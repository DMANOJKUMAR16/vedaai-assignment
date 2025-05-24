'use client';
import { useRef } from 'react';
import { GeneratedPaper, Question } from '@/types';
import { Download } from 'lucide-react';

interface QuestionPaperProps {
  paper: GeneratedPaper;
  aiMessage?: string;
  onDownload?: () => void;
}

const difficultyClass: Record<Question['difficulty'], string> = {
  Easy: 'badge-easy',
  Moderate: 'badge-moderate',
  Challenging: 'badge-challenging',
};

export default function QuestionPaper({ paper, aiMessage, onDownload }: QuestionPaperProps) {
  const paperRef = useRef<HTMLDivElement>(null);

  return (
    <div className="space-y-4">
      {/* AI message banner */}
      {aiMessage && (
        <div className="bg-neutral-900 text-white rounded-2xl p-4 flex items-start justify-between gap-4 no-print">
          <p className="text-[13px] leading-relaxed flex-1">{aiMessage}</p>
          <button
            onClick={onDownload}
            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-[12px] font-medium px-4 py-2 rounded-xl transition-colors flex-shrink-0"
          >
            <Download size={14} />
            Download as PDF
          </button>
        </div>
      )}

      {/* Paper */}
      <div ref={paperRef} className="bg-white rounded-2xl border border-neutral-200 shadow-card print-paper">
        {/* Header */}
        <div className="text-center py-8 px-8 border-b border-neutral-200">
          <h1 className="text-[22px] font-bold text-neutral-900">{paper.schoolName}</h1>
          <p className="text-[14px] font-semibold text-neutral-700 mt-1">Subject: {paper.subject}</p>
          <p className="text-[14px] font-semibold text-neutral-700">Class: {paper.className}</p>
        </div>

        <div className="px-8 py-6 space-y-4">
          {/* Meta info */}
          <div className="flex items-start justify-between text-[13px]">
            <span className="font-semibold text-neutral-800">Time Allowed: {paper.timeAllowed}</span>
            <span className="font-semibold text-neutral-800">Maximum Marks: {paper.maximumMarks}</span>
          </div>

          <p className="text-[13px] font-semibold text-neutral-800">{paper.generalInstructions}</p>

          {/* Student info */}
          <div className="space-y-2 text-[13px] text-neutral-800">
            <div className="flex items-center gap-2">
              <span className="font-medium">Name:</span>
              <span className="border-b border-neutral-400 flex-1 max-w-[160px]">&nbsp;</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium">Roll Number:</span>
              <span className="border-b border-neutral-400 flex-1 max-w-[120px]">&nbsp;</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium">Class: {paper.className} Section:</span>
              <span className="border-b border-neutral-400 flex-1 max-w-[80px]">&nbsp;</span>
            </div>
          </div>

          {/* Sections */}
          {paper.sections.map((section, si) => (
            <div key={si} className="space-y-3">
              <h2 className="text-[15px] font-bold text-neutral-900 text-center mt-4">
                {section.title}
              </h2>

              <div>
                <p className="text-[13px] font-bold text-neutral-800">{section.questionType}</p>
                <p className="text-[12px] italic text-neutral-500">{section.instruction}</p>
              </div>

              <ol className="space-y-3">
                {section.questions.map((q, qi) => (
                  <li key={q.id} className="flex items-start gap-2 text-[13px] text-neutral-800">
                    <span className="flex-shrink-0 font-medium">{qi + 1}.</span>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <span className="flex-1">{q.text}</span>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${difficultyClass[q.difficulty]}`}>
                            {q.difficulty}
                          </span>
                          <span className="text-neutral-500 text-[12px] whitespace-nowrap">
                            [{q.marks} Marks]
                          </span>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ))}

          <div className="pt-4 border-t border-neutral-200">
            <p className="text-[13px] font-bold text-neutral-900">End of Question Paper</p>
          </div>

          {/* Answer Key */}
          {paper.sections.some((s) => s.questions.some((q) => q.answerKey)) && (
            <div className="space-y-3 mt-6 pt-6 border-t border-neutral-200">
              <h3 className="text-[15px] font-bold text-neutral-900">Answer Key:</h3>
              {paper.sections.map((section) =>
                section.questions.map((q, qi) =>
                  q.answerKey ? (
                    <div key={q.id} className="flex gap-2 text-[13px] text-neutral-700">
                      <span className="font-medium flex-shrink-0">{qi + 1}.</span>
                      <span>{q.answerKey}</span>
                    </div>
                  ) : null
                )
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
