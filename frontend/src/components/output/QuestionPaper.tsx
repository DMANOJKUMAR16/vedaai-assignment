'use client';
import { GeneratedPaper, Question } from '@/types';
import { Download } from 'lucide-react';

interface Props {
  paper: GeneratedPaper;
  aiMessage?: string;
  onDownload?: () => void;
}

const diffCls: Record<Question['difficulty'], string> = {
  Easy: 'bg-green-100 text-green-700 border border-green-200',
  Moderate: 'bg-amber-100 text-amber-700 border border-amber-200',
  Challenging: 'bg-red-100 text-red-700 border border-red-200',
};

export default function QuestionPaper({ paper, aiMessage, onDownload }: Props) {
  return (
    <div className="space-y-4">
      {/* AI banner */}
      {aiMessage && (
        <div className="bg-neutral-900 text-white rounded-2xl p-5 flex items-start justify-between gap-4 no-print">
          <p className="text-[13px] leading-relaxed flex-1 font-medium">{aiMessage}</p>
          <button onClick={onDownload}
            className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-[12px] font-semibold px-4 py-2 rounded-xl transition-colors flex-shrink-0 border border-white/10">
            <Download size={13} />
            Download as PDF
          </button>
        </div>
      )}

      {/* Paper body */}
      <div className="bg-white rounded-2xl border border-neutral-200 shadow-[0_1px_4px_rgba(0,0,0,0.06)] print-paper">
        {/* School header */}
        <div className="text-center py-8 px-8 border-b border-neutral-100">
          <h1 className="text-[22px] font-bold text-neutral-900 leading-tight">{paper.schoolName}</h1>
          <p className="text-[14px] font-semibold text-neutral-700 mt-1">Subject: {paper.subject}</p>
          <p className="text-[14px] font-semibold text-neutral-700 leading-snug">Class: {paper.className}</p>
        </div>

        <div className="px-8 py-6">
          {/* Time / Marks */}
          <div className="flex items-start justify-between mb-4">
            <p className="text-[13px] font-bold text-neutral-800">Time Allowed: {paper.timeAllowed}</p>
            <p className="text-[13px] font-bold text-neutral-800">Maximum Marks: {paper.maximumMarks}</p>
          </div>

          <p className="text-[13px] font-bold text-neutral-800 mb-4">{paper.generalInstructions}</p>

          {/* Student fields */}
          <div className="space-y-[10px] mb-6 text-[13px] text-neutral-800">
            {[['Name', '180px'], ['Roll Number', '140px'], ['Class: ' + paper.className + ' Section', '90px']].map(([label, w]) => (
              <div key={label} className="flex items-end gap-1">
                <span className="font-medium whitespace-nowrap">{label}:</span>
                <span className="border-b border-neutral-400 flex-shrink-0" style={{ width: w, display: 'inline-block' }}>&nbsp;</span>
              </div>
            ))}
          </div>

          {/* Sections */}
          {paper.sections.map((sec, si) => (
            <div key={si} className="mb-6">
              <h2 className="text-[15px] font-bold text-neutral-900 text-center mb-3">{sec.title}</h2>
              <p className="text-[13px] font-bold text-neutral-800 mb-0.5">{sec.questionType}</p>
              <p className="text-[12px] italic text-neutral-500 mb-3">{sec.instruction}</p>

              <ol className="space-y-3">
                {sec.questions.map((q, qi) => (
                  <li key={q.id} className="flex gap-2 text-[13px] text-neutral-800">
                    <span className="font-medium flex-shrink-0 mt-0.5">{qi + 1}.</span>
                    <div className="flex-1 flex items-start justify-between gap-3">
                      <span className="flex-1 leading-relaxed">{q.text}</span>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span className={`text-[10px] font-semibold px-2 py-[2px] rounded-full ${diffCls[q.difficulty]}`}>
                          {q.difficulty}
                        </span>
                        <span className="text-[12px] text-neutral-500 whitespace-nowrap">[{q.marks} Marks]</span>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ))}

          <p className="text-[13px] font-bold text-neutral-900 pt-4 border-t border-neutral-200">End of Question Paper</p>

          {/* Answer key */}
          {paper.sections.some(s => s.questions.some(q => q.answerKey)) && (
            <div className="mt-6 pt-6 border-t border-neutral-200">
              <h3 className="text-[14px] font-bold text-neutral-900 mb-3">Answer Key:</h3>
              <ol className="space-y-2">
                {paper.sections.flatMap(s => s.questions).filter(q => q.answerKey).map((q, i) => (
                  <li key={q.id} className="flex gap-2 text-[13px] text-neutral-700">
                    <span className="font-medium flex-shrink-0">{i + 1}.</span>
                    <span className="leading-relaxed">{q.answerKey}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
