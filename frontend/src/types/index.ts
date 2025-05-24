export interface QuestionType {
  type: string;
  numberOfQuestions: number;
  marksPerQuestion: number;
}

export interface Assignment {
  _id: string;
  title: string;
  subject?: string;
  className?: string;
  schoolName?: string;
  dueDate?: string;
  questionTypes: QuestionType[];
  additionalInstructions?: string;
  uploadedFileName?: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  jobId?: string;
  totalQuestions: number;
  totalMarks: number;
  createdAt: string;
  updatedAt: string;
}

export interface Question {
  id: string;
  text: string;
  difficulty: 'Easy' | 'Moderate' | 'Challenging';
  marks: number;
  answerKey?: string;
}

export interface Section {
  title: string;
  questionType: string;
  instruction: string;
  questions: Question[];
  totalMarks: number;
}

export interface GeneratedPaper {
  _id: string;
  assignmentId: string;
  schoolName: string;
  subject: string;
  className: string;
  timeAllowed: string;
  maximumMarks: number;
  generalInstructions: string;
  sections: Section[];
  aiMessage?: string;
  createdAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  cached?: boolean;
}

export interface WSMessage {
  type: 'connected' | 'subscribed' | 'assignment_update';
  assignmentId?: string;
  status?: string;
  progress?: number;
  message?: string;
  result?: { paperId: string };
  timestamp?: string;
}

// Create assignment form steps
export interface CreateAssignmentStep1 {
  title: string;
  subject: string;
  className: string;
  schoolName: string;
  dueDate: string;
}

export interface CreateAssignmentStep2 {
  questionTypes: QuestionType[];
  additionalInstructions: string;
  file?: File | null;
}

export type CreateAssignmentForm = CreateAssignmentStep1 & CreateAssignmentStep2;
