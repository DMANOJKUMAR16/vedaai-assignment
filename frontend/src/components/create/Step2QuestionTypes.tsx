'use client';
import { useRef } from 'react';
import { ChevronDown, X, Plus, Upload, Mic } from 'lucide-react';
import { QuestionType } from '@/types';

const QTYPES = [
  'Multiple Choice Questions','Short Questions','Long Answer Questions',
  'Diagram/Graph-Based Questions','Numerical Problems','True/False Questions',
  'Fill in the Blanks','Match the Following','Essay Questions',
];

interface P {
  questionTypes: QuestionType[]; additionalInstructions: string; file: File | null;
  onChangeQuestionTypes: (v: QuestionType[]) => void;
  onChangeInstructions: (v: string) => void;
  onChangeFile: (f: File | null) => void;
  errors: { questionTypes?: string };
}

function Counter({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <div className="flex items-center gap-[8px] bg-[#F4F4F5] rounded-[10px]" style={{ padding: '7px 10px' }}>
      <button type="button" onClick={() => onChange(Math.max(1, value - 1))}
        className="w-4 h-4 flex items-center justify-center text-[#71717A] hover:text-[#18181B] select-none"
        style={{ fontSize: 16, lineHeight: 1 }}>−</button>
      <span style={{ fontSize: 13, fontWeight: 600, color: '#18181B', minWidth: 20, textAlign: 'center' }}>{value}</span>
      <button type="button" onClick={() => onChange(value + 1)}
        className="w-4 h-4 flex items-center justify-center text-[#71717A] hover:text-[#18181B] select-none"
        style={{ fontSize: 16, lineHeight: 1 }}>+</button>
    </div>
  );
}

export default function Step2QuestionTypes({ questionTypes, additionalInstructions, file, onChangeQuestionTypes, onChangeInstructions, onChangeFile, errors }: P) {
  const ref = useRef<HTMLInputElement>(null);
  const totalQ = questionTypes.reduce((s, q) => s + q.numberOfQuestions, 0);
  const totalM = questionTypes.reduce((s, q) => s + q.numberOfQuestions * q.marksPerQuestion, 0);
  const add  = () => onChangeQuestionTypes([...questionTypes, { type: 'Short Questions', numberOfQuestions: 4, marksPerQuestion: 4 }]);
  const rem  = (i: number) => onChangeQuestionTypes(questionTypes.filter((_, j) => j !== i));
  const upd  = (i: number, k: keyof QuestionType, v: string | number) =>
    onChangeQuestionTypes(questionTypes.map((q, j) => j === i ? { ...q, [k]: v } : q));

  return (
    <div className="space-y-5">
      {/* Upload */}
      <div>
        <div onClick={() => ref.current?.click()}
          className="border-2 border-dashed border-[#D4D4D8] rounded-[16px] p-7 flex flex-col items-center cursor-pointer hover:border-[#F05A28] hover:bg-orange-50/20 transition-all">
          <div className="w-10 h-10 rounded-full bg-[#F4F4F5] flex items-center justify-center mb-2.5">
            <Upload size={17} strokeWidth={1.8} className="text-[#A1A1AA]" />
          </div>
          <p style={{ fontSize: 13, fontWeight: 500, color: '#3F3F46' }}>
            {file ? file.name : 'Choose a file or drag & drop it here'}
          </p>
          <p style={{ fontSize: 11, color: '#A1A1AA', marginTop: 2 }}>JPEG, PNG, upto 10MB</p>
          <button type="button" onClick={e => { e.stopPropagation(); ref.current?.click(); }}
            className="mt-3 bg-white border border-[#E4E4E7] rounded-[8px] hover:bg-[#FAFAFA] transition-colors"
            style={{ fontSize: 12, fontWeight: 500, color: '#52525B', padding: '6px 18px' }}>
            Browse Files
          </button>
        </div>
        <p style={{ fontSize: 11, color: '#A1A1AA', textAlign: 'center', marginTop: 6 }}>
          Upload images of your preferred document/image
        </p>
        <input ref={ref} type="file" accept="image/jpeg,image/png,application/pdf" className="hidden"
          onChange={e => onChangeFile(e.target.files?.[0] || null)} />
      </div>

      {/* Question types table */}
      <div>
        {/* Header row (desktop) */}
        <div className="hidden md:grid mb-2 px-1" style={{ gridTemplateColumns: '1fr 110px 90px 28px', gap: 12 }}>
          {['Question Type','No. of Questions','Marks',''].map(h => (
            <span key={h} style={{ fontSize: 11, fontWeight: 600, color: '#A1A1AA', textTransform: 'uppercase', letterSpacing: '.04em', textAlign: h === '' ? 'left' : 'center' }}>{h}</span>
          ))}
        </div>

        <div className="space-y-[10px]">
          {questionTypes.map((qt, i) => (
            <div key={i} className="bg-white border border-[#E4E4E7] rounded-[14px] p-3">
              {/* Desktop */}
              <div className="hidden md:grid items-center" style={{ gridTemplateColumns: '1fr 110px 90px 28px', gap: 12 }}>
                <div className="relative">
                  <select value={qt.type} onChange={e => upd(i, 'type', e.target.value)}
                    className="w-full appearance-none bg-white border border-[#E4E4E7] rounded-[10px] pr-8 focus:outline-none focus:ring-2 focus:ring-[#F05A28]/15 focus:border-[#F05A28] transition-all"
                    style={{ fontSize: 13, color: '#3F3F46', padding: '9px 14px' }}>
                    {QTYPES.map(o => <option key={o}>{o}</option>)}
                  </select>
                  <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#A1A1AA] pointer-events-none" />
                </div>
                <div className="flex justify-center"><Counter value={qt.numberOfQuestions} onChange={v => upd(i,'numberOfQuestions',v)} /></div>
                <div className="flex justify-center"><Counter value={qt.marksPerQuestion} onChange={v => upd(i,'marksPerQuestion',v)} /></div>
                <button type="button" onClick={() => rem(i)}
                  className="w-6 h-6 flex items-center justify-center hover:bg-[#F4F4F5] rounded-[6px] transition-colors">
                  <X size={13} className="text-[#A1A1AA]" />
                </button>
              </div>
              {/* Mobile */}
              <div className="md:hidden space-y-2">
                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <select value={qt.type} onChange={e => upd(i,'type',e.target.value)}
                      className="w-full appearance-none bg-white border border-[#E4E4E7] rounded-[10px] pr-8 focus:outline-none"
                      style={{ fontSize: 13, color: '#3F3F46', padding: '9px 14px' }}>
                      {QTYPES.map(o => <option key={o}>{o}</option>)}
                    </select>
                    <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-[#A1A1AA] pointer-events-none" />
                  </div>
                  <button type="button" onClick={() => rem(i)} className="p-1.5 hover:bg-[#F4F4F5] rounded-[6px]">
                    <X size={13} className="text-[#A1A1AA]" />
                  </button>
                </div>
                <div className="flex gap-4">
                  <div className="flex-1"><p style={{ fontSize: 11, color: '#A1A1AA', marginBottom: 4 }}>No. of Qs</p><Counter value={qt.numberOfQuestions} onChange={v => upd(i,'numberOfQuestions',v)} /></div>
                  <div className="flex-1"><p style={{ fontSize: 11, color: '#A1A1AA', marginBottom: 4 }}>Marks</p><Counter value={qt.marksPerQuestion} onChange={v => upd(i,'marksPerQuestion',v)} /></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {errors.questionTypes && <p style={{ fontSize: 11, color: '#EF4444', marginTop: 6 }}>{errors.questionTypes}</p>}

        <button type="button" onClick={add}
          className="mt-3 flex items-center gap-2 hover:opacity-80 transition-opacity"
          style={{ fontSize: 13, fontWeight: 500, color: '#3F3F46' }}>
          <div className="w-7 h-7 rounded-full bg-[#18181B] flex items-center justify-center">
            <Plus size={13} color="white" />
          </div>
          Add Question Type
        </button>

        <div className="flex justify-end gap-5 mt-3" style={{ fontSize: 13 }}>
          <span style={{ color: '#71717A' }}>Total Questions : <strong style={{ color: '#18181B' }}>{totalQ}</strong></span>
          <span style={{ color: '#71717A' }}>Total Marks : <strong style={{ color: '#18181B' }}>{totalM}</strong></span>
        </div>
      </div>

      {/* Additional info */}
      <div>
        <label className="block mb-[6px]" style={{ fontSize: 13, fontWeight: 600, color: '#3F3F46' }}>
          Additional Information <span style={{ fontWeight: 400, color: '#A1A1AA' }}>(For better output)</span>
        </label>
        <div className="relative">
          <textarea value={additionalInstructions} onChange={e => onChangeInstructions(e.target.value)}
            placeholder="e.g Generate a question paper for 3 hour exam duration..."
            rows={3} className="w-full px-4 py-3 bg-white border border-[#E4E4E7] rounded-[12px] resize-none focus:outline-none focus:ring-2 focus:ring-[#F05A28]/15 focus:border-[#F05A28] transition-all"
            style={{ fontSize: 13, color: '#18181B' }} />
          <button className="absolute bottom-3 right-3 p-1 hover:bg-[#F4F4F5] rounded-[6px] transition-colors">
            <Mic size={13} className="text-[#A1A1AA]" />
          </button>
        </div>
      </div>
    </div>
  );
}
