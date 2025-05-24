import mongoose, { Document, Schema } from 'mongoose';

export interface IQuestionType {
  type: string;
  numberOfQuestions: number;
  marksPerQuestion: number;
}

export interface IAssignment extends Document {
  _id: mongoose.Types.ObjectId;
  title: string;
  subject?: string;
  className?: string;
  schoolName?: string;
  dueDate?: Date;
  questionTypes: IQuestionType[];
  additionalInstructions?: string;
  uploadedFilePath?: string;
  uploadedFileName?: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  jobId?: string;
  totalQuestions: number;
  totalMarks: number;
  createdAt: Date;
  updatedAt: Date;
}

const QuestionTypeSchema = new Schema<IQuestionType>({
  type: { type: String, required: true },
  numberOfQuestions: { type: Number, required: true, min: 1 },
  marksPerQuestion: { type: Number, required: true, min: 1 },
});

const AssignmentSchema = new Schema<IAssignment>(
  {
    title: { type: String, required: true, trim: true },
    subject: { type: String, trim: true },
    className: { type: String, trim: true },
    schoolName: { type: String, trim: true },
    dueDate: { type: Date },
    questionTypes: { type: [QuestionTypeSchema], required: true, validate: [(v: IQuestionType[]) => v.length > 0, 'At least one question type required'] },
    additionalInstructions: { type: String, trim: true },
    uploadedFilePath: { type: String },
    uploadedFileName: { type: String },
    status: { type: String, enum: ['pending', 'processing', 'completed', 'failed'], default: 'pending' },
    jobId: { type: String },
    totalQuestions: { type: Number, default: 0 },
    totalMarks: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Assignment = mongoose.model<IAssignment>('Assignment', AssignmentSchema);
