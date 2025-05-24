import { GoogleGenerativeAI } from '@google/generative-ai';
import { IQuestionType } from '../models/Assignment';
import { ISection, IQuestion } from '../models/GeneratedPaper';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

interface GenerateQuestionsInput {
  title: string;
  subject?: string;
  className?: string;
  schoolName?: string;
  questionTypes: IQuestionType[];
  additionalInstructions?: string;
  uploadedContent?: string;
}

interface GeneratedOutput {
  schoolName: string;
  subject: string;
  className: string;
  timeAllowed: string;
  maximumMarks: number;
  generalInstructions: string;
  sections: ISection[];
  aiMessage: string;
}

export const generateQuestions = async (input: GenerateQuestionsInput): Promise<GeneratedOutput> => {
  const { title, subject, className, schoolName, questionTypes, additionalInstructions, uploadedContent } = input;

  const totalMarks = questionTypes.reduce((sum, qt) => sum + qt.numberOfQuestions * qt.marksPerQuestion, 0);
  const totalQuestions = questionTypes.reduce((sum, qt) => sum + qt.numberOfQuestions, 0);

  const questionTypesDescription = questionTypes
    .map((qt, i) => `Section ${String.fromCharCode(65 + i)}: ${qt.numberOfQuestions} ${qt.type} (${qt.marksPerQuestion} marks each)`)
    .join('\n');

  const prompt = `You are an expert educational assessment creator. Generate a structured question paper.

Assignment Title: ${title}
Subject: ${subject || 'General'}
Class/Grade: ${className || 'Not specified'}
School: ${schoolName || 'School Name'}
Total Questions: ${totalQuestions}
Total Marks: ${totalMarks}

Question Structure:
${questionTypesDescription}

${additionalInstructions ? `Additional Instructions: ${additionalInstructions}` : ''}
${uploadedContent ? `Reference Material:\n${uploadedContent}` : ''}

Distribute difficulty as Easy, Moderate, or Challenging evenly across questions.

IMPORTANT: Respond ONLY with valid JSON, no markdown, no backticks, no explanation.

{
  "schoolName": "${schoolName || 'School Name'}",
  "subject": "${subject || 'General'}",
  "className": "${className || 'Class'}",
  "timeAllowed": "45 minutes",
  "maximumMarks": ${totalMarks},
  "generalInstructions": "All questions are compulsory unless stated otherwise.",
  "aiMessage": "Certainly! Here are customized Question Papers for ${subject || 'your subject'} class on the relevant chapters:",
  "sections": [
    {
      "title": "Section A",
      "questionType": "Short Answer Questions",
      "instruction": "Attempt all questions. Each question carries 2 marks",
      "totalMarks": 20,
      "questions": [
        {
          "id": "A1",
          "text": "Question text here",
          "difficulty": "Easy",
          "marks": 2,
          "answerKey": "Brief answer key"
        }
      ]
    }
  ]
}`;

  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
  const result = await model.generateContent(prompt);
  const responseText = result.response.text();

  // Strip markdown fences if present
  const cleaned = responseText
    .replace(/```json\s*/gi, '')
    .replace(/```\s*/gi, '')
    .trim();

  let parsed: GeneratedOutput;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('Failed to parse AI response as JSON');
    parsed = JSON.parse(jsonMatch[0]);
  }

  if (!parsed.sections || !Array.isArray(parsed.sections)) {
    throw new Error('Invalid AI response: missing sections');
  }

  parsed.sections = parsed.sections.map((section, i) => ({
    ...section,
    title: section.title || `Section ${String.fromCharCode(65 + i)}`,
    questions: (section.questions || []).map((q: IQuestion, qi: number) => ({
      ...q,
      id: q.id || `${String.fromCharCode(65 + i)}${qi + 1}`,
      difficulty: q.difficulty || 'Moderate',
    })),
  }));

  return parsed;
};
