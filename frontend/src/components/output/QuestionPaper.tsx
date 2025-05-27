'use client';
import { GeneratedPaper, Question } from '@/types';
import { Download } from 'lucide-react';

interface P { paper: GeneratedPaper; aiMessage?: string; onDownload?: () => void; }

const diff: Record<Question['difficulty'], string> = {
  Easy:        'background:#DCFCE7;color:#15803D;border:1px solid #BBF7D0',
  Moderate:    'background:#FEF3C7;color:#92400E;border:1px solid #FDE68A',
  Challenging: 'background:#FEE2E2;color:#991B1B;border:1px solid #FECACA',
};

export default function QuestionPaper({ paper, aiMessage, onDownload }: P) {
  return (
    <div className="space-y-4">
      {/* AI banner */}
      {aiMessage && (
        <div className="rounded-[18px] p-5 flex items-start justify-between gap-4 no-print"
          style={{ background: '#18181B' }}>
          <p style={{ fontSize: 13, color: 'white', lineHeight: '20px', fontWeight: 500 }}>{aiMessage}</p>
          <button onClick={onDownload}
            className="flex items-center gap-[6px] rounded-[10px] transition-colors flex-shrink-0 hover:bg-white/20"
            style={{ fontSize: 12, fontWeight: 600, color: 'white', background: 'rgba(255,255,255,0.1)', padding: '8px 16px', border: '1px solid rgba(255,255,255,0.1)' }}>
            <Download size={13} /> Download as PDF
          </button>
        </div>
      )}

      {/* Paper */}
      <div className="bg-white rounded-[20px] border border-[#E4E4E7] print-paper"
        style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
        {/* School header */}
        <div className="text-center py-8 px-8 border-b border-[#F4F4F5]">
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#18181B', lineHeight: 1.2 }}>{paper.schoolName}</h1>
          <p style={{ fontSize: 14, fontWeight: 600, color: '#3F3F46', marginTop: 6 }}>Subject: {paper.subject}</p>
          <p style={{ fontSize: 14, fontWeight: 600, color: '#3F3F46', marginTop: 2 }}>Class: {paper.className}</p>
        </div>

        <div className="px-8 py-6">
          <div className="flex justify-between mb-4">
            <p style={{ fontSize: 13, fontWeight: 700, color: '#18181B' }}>Time Allowed: {paper.timeAllowed}</p>
            <p style={{ fontSize: 13, fontWeight: 700, color: '#18181B' }}>Maximum Marks: {paper.maximumMarks}</p>
          </div>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#18181B', marginBottom: 16 }}>{paper.generalInstructions}</p>

          {/* Student info fields */}
          <div style={{ marginBottom: 24 }} className="space-y-[10px]">
            {[['Name', 180], ['Roll Number', 140], [`Class: ${paper.className} Section`, 90]] .map(([label, w]) => (
              <div key={label as string} className="flex items-end gap-1" style={{ fontSize: 13, color: '#18181B' }}>
                <span style={{ fontWeight: 500, whiteSpace: 'nowrap' }}>{label}:</span>
                <span style={{ borderBottom: '1px solid #A1A1AA', width: w as number, display: 'inline-block', marginLeft: 4 }}>&nbsp;</span>
              </div>
            ))}
          </div>

          {/* Sections */}
          {paper.sections.map((sec, si) => (
            <div key={si} className="mb-8">
              <h2 style={{ fontSize: 15, fontWeight: 700, color: '#18181B', textAlign: 'center', marginBottom: 12 }}>{sec.title}</h2>
              <p style={{ fontSize: 13, fontWeight: 700, color: '#18181B', marginBottom: 2 }}>{sec.questionType}</p>
              <p style={{ fontSize: 12, fontStyle: 'italic', color: '#71717A', marginBottom: 14 }}>{sec.instruction}</p>
              <ol className="space-y-3">
                {sec.questions.map((q, qi) => (
                  <li key={q.id} className="flex gap-2" style={{ fontSize: 13, color: '#18181B' }}>
                    <span style={{ fontWeight: 500, flexShrink: 0, marginTop: 2 }}>{qi + 1}.</span>
                    <div className="flex-1 flex items-start justify-between gap-3">
                      <span style={{ lineHeight: '20px' }}>{q.text}</span>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span style={{ fontSize: 10, fontWeight: 700, borderRadius: 9999, padding: '2px 8px', ...Object.fromEntries(diff[q.difficulty].split(';').map(s => { const [k,v] = s.split(':'); return [k?.trim().replace(/-./g,x=>x[1].toUpperCase()),v?.trim()]; }).filter(([k])=>k)) }}>
                          {q.difficulty}
                        </span>
                        <span style={{ fontSize: 12, color: '#71717A', whiteSpace: 'nowrap' }}>[{q.marks} Marks]</span>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ))}

          <p style={{ fontSize: 13, fontWeight: 700, color: '#18181B', paddingTop: 16, borderTop: '1px solid #F4F4F5' }}>
            End of Question Paper
          </p>

          {/* Answer Key */}
          {paper.sections.some(s => s.questions.some(q => q.answerKey)) && (
            <div style={{ marginTop: 24, paddingTop: 24, borderTop: '1px solid #F4F4F5' }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: '#18181B', marginBottom: 12 }}>Answer Key:</h3>
              <ol className="space-y-2">
                {paper.sections.flatMap(s => s.questions).filter(q => q.answerKey).map((q, i) => (
                  <li key={q.id} className="flex gap-2" style={{ fontSize: 13, color: '#3F3F46' }}>
                    <span style={{ fontWeight: 500, flexShrink: 0 }}>{i+1}.</span>
                    <span style={{ lineHeight: '20px' }}>{q.answerKey}</span>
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
