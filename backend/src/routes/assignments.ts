import express, { Request, Response } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { Assignment } from '../models/Assignment';
import { GeneratedPaper } from '../models/GeneratedPaper';
import { questionQueue } from '../config/queue';
import { redis, getCacheKey, CACHE_TTL } from '../config/redis';

const router = express.Router();

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = process.env.UPLOAD_DIR || 'uploads';
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  limits: { fileSize: parseInt(process.env.MAX_FILE_SIZE || '10485760') },
  fileFilter: (req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'application/pdf', 'text/plain'];
    if (allowed.includes(file.mimetype)) cb(null, true);
    else cb(new Error('Only JPEG, PNG, PDF, and TXT files are allowed'));
  },
});

// GET /api/assignments — list all
router.get('/', async (req: Request, res: Response) => {
  try {
    const cacheKey = getCacheKey('assignments', 'list');
    const cached = await redis.get<string>(cacheKey);
    if (cached) {
      return res.json({ success: true, data: cached, cached: true });
    }

    const assignments = await Assignment.find().sort({ createdAt: -1 }).lean();
    await redis.set(cacheKey, assignments, { ex: 60 }); // 60s cache
    return res.json({ success: true, data: assignments });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to fetch assignments' });
  }
});

// GET /api/assignments/:id
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const cacheKey = getCacheKey('assignment', id);
    const cached = await redis.get<string>(cacheKey);
    if (cached) return res.json({ success: true, data: cached });

    const assignment = await Assignment.findById(id).lean();
    if (!assignment) return res.status(404).json({ success: false, message: 'Assignment not found' });

    await redis.set(cacheKey, assignment, { ex: CACHE_TTL });
    return res.json({ success: true, data: assignment });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to fetch assignment' });
  }
});

// POST /api/assignments — create
router.post('/', upload.single('file'), async (req: Request, res: Response) => {
  try {
    const { title, subject, className, schoolName, dueDate, questionTypes, additionalInstructions } = req.body;

    if (!title?.trim()) return res.status(400).json({ success: false, message: 'Title is required' });

    let parsedQuestionTypes;
    try {
      parsedQuestionTypes = typeof questionTypes === 'string' ? JSON.parse(questionTypes) : questionTypes;
    } catch {
      return res.status(400).json({ success: false, message: 'Invalid question types format' });
    }

    if (!parsedQuestionTypes?.length) {
      return res.status(400).json({ success: false, message: 'At least one question type is required' });
    }

    for (const qt of parsedQuestionTypes) {
      if (!qt.type || qt.numberOfQuestions < 1 || qt.marksPerQuestion < 1) {
        return res.status(400).json({ success: false, message: 'Invalid question type data' });
      }
    }

    const totalQuestions = parsedQuestionTypes.reduce((s: number, qt: { numberOfQuestions: number }) => s + qt.numberOfQuestions, 0);
    const totalMarks = parsedQuestionTypes.reduce((s: number, qt: { numberOfQuestions: number; marksPerQuestion: number }) => s + qt.numberOfQuestions * qt.marksPerQuestion, 0);

    const assignment = new Assignment({
      title: title.trim(),
      subject: subject?.trim(),
      className: className?.trim(),
      schoolName: schoolName?.trim(),
      dueDate: dueDate ? new Date(dueDate) : undefined,
      questionTypes: parsedQuestionTypes,
      additionalInstructions: additionalInstructions?.trim(),
      uploadedFilePath: req.file?.path,
      uploadedFileName: req.file?.originalname,
      status: 'pending',
      totalQuestions,
      totalMarks,
    });

    await assignment.save();

    // Invalidate list cache
    await redis.del(getCacheKey('assignments', 'list'));

    // Add to queue
    const job = await questionQueue.add(
      'generate-questions',
      {
        assignmentId: assignment._id.toString(),
        uploadedContent: undefined,
      },
      { jobId: `assignment-${assignment._id}` }
    );

    await Assignment.findByIdAndUpdate(assignment._id, { jobId: job.id });

    return res.status(201).json({
      success: true,
      data: assignment,
      message: 'Assignment created. Generating questions...',
    });
  } catch (error) {
    console.error('Create assignment error:', error);
    return res.status(500).json({ success: false, message: 'Failed to create assignment' });
  }
});

// DELETE /api/assignments/:id
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const assignment = await Assignment.findByIdAndDelete(id);
    if (!assignment) return res.status(404).json({ success: false, message: 'Assignment not found' });

    await GeneratedPaper.findOneAndDelete({ assignmentId: id });
    await redis.del(getCacheKey('assignment', id));
    await redis.del(getCacheKey('assignments', 'list'));

    return res.json({ success: true, message: 'Assignment deleted' });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to delete assignment' });
  }
});

// GET /api/assignments/:id/output — get generated paper
router.get('/:id/output', async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const cacheKey = getCacheKey('output', id);
    const cached = await redis.get<string>(cacheKey);
    if (cached) return res.json({ success: true, data: cached });

    const paper = await GeneratedPaper.findOne({ assignmentId: id }).lean();
    if (!paper) return res.status(404).json({ success: false, message: 'Generated paper not found' });

    await redis.set(cacheKey, paper, { ex: CACHE_TTL });
    return res.json({ success: true, data: paper });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to fetch output' });
  }
});

// POST /api/assignments/:id/regenerate
router.post('/:id/regenerate', async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const assignment = await Assignment.findById(id);
    if (!assignment) return res.status(404).json({ success: false, message: 'Assignment not found' });

    await Assignment.findByIdAndUpdate(id, { status: 'pending' });
    await redis.del(getCacheKey('output', id));
    await redis.del(getCacheKey('assignment', id));

    const job = await questionQueue.add('generate-questions', { assignmentId: id });
    await Assignment.findByIdAndUpdate(id, { jobId: job.id });

    return res.json({ success: true, message: 'Regeneration started' });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to start regeneration' });
  }
});

export default router;
