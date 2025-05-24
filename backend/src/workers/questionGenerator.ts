import 'dotenv/config';
import { Worker, Job } from 'bullmq';
import mongoose from 'mongoose';
import { connectDB } from '../config/db';
import { queueConnection } from '../config/queue';
import { Assignment } from '../models/Assignment';
import { GeneratedPaper } from '../models/GeneratedPaper';
import { generateQuestions } from '../services/aiService';
import { notifyAssignmentUpdate } from '../services/websocket';

interface GenerationJobData {
  assignmentId: string;
  uploadedContent?: string;
}

const processJob = async (job: Job<GenerationJobData>): Promise<void> => {
  const { assignmentId, uploadedContent } = job.data;
  console.log(`🔄 Processing job ${job.id} for assignment ${assignmentId}`);

  try {
    // Update status to processing
    const assignment = await Assignment.findByIdAndUpdate(
      assignmentId,
      { status: 'processing', jobId: job.id },
      { new: true }
    );

    if (!assignment) throw new Error('Assignment not found');

    // Notify frontend
    notifyAssignmentUpdate(assignmentId, {
      status: 'processing',
      progress: 10,
      message: 'Starting AI question generation...',
    });

    await job.updateProgress(20);

    notifyAssignmentUpdate(assignmentId, {
      status: 'processing',
      progress: 40,
      message: 'Generating questions with AI...',
    });

    // Generate questions
    const generated = await generateQuestions({
      title: assignment.title,
      subject: assignment.subject,
      className: assignment.className,
      schoolName: assignment.schoolName,
      questionTypes: assignment.questionTypes,
      additionalInstructions: assignment.additionalInstructions,
      uploadedContent,
    });

    await job.updateProgress(80);

    notifyAssignmentUpdate(assignmentId, {
      status: 'processing',
      progress: 80,
      message: 'Saving generated paper...',
    });

    // Save generated paper
    await GeneratedPaper.findOneAndDelete({ assignmentId });
    const paper = new GeneratedPaper({
      assignmentId: new mongoose.Types.ObjectId(assignmentId),
      ...generated,
    });
    await paper.save();

    // Mark assignment as completed
    await Assignment.findByIdAndUpdate(assignmentId, { status: 'completed' });

    await job.updateProgress(100);

    notifyAssignmentUpdate(assignmentId, {
      status: 'completed',
      progress: 100,
      message: 'Question paper ready!',
      result: { paperId: paper._id.toString() },
    });

    console.log(`✅ Job ${job.id} completed for assignment ${assignmentId}`);
  } catch (error) {
    console.error(`❌ Job ${job.id} failed:`, error);

    await Assignment.findByIdAndUpdate(assignmentId, { status: 'failed' });

    notifyAssignmentUpdate(assignmentId, {
      status: 'failed',
      progress: 0,
      message: error instanceof Error ? error.message : 'Generation failed',
    });

    throw error;
  }
};

const startWorker = async (): Promise<void> => {
  await connectDB();

  const worker = new Worker<GenerationJobData>('question-generation', processJob, {
    connection: queueConnection,
    concurrency: 3,
  });

  worker.on('completed', (job) => console.log(`✅ Job ${job.id} completed`));
  worker.on('failed', (job, err) => console.error(`❌ Job ${job?.id} failed:`, err.message));
  worker.on('active', (job) => console.log(`🔄 Job ${job.id} active`));

  console.log('🚀 Question generation worker started');
};

startWorker().catch(console.error);
