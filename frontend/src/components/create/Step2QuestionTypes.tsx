'use client';
import { useRef } from 'react';
import { ChevronDown, X, Plus, Upload, Mic } from 'lucide-react';
import { QuestionType } from '@/types';

const Q_TYPES = [
  'Multiple Choice Questions','Short Questions','Long Answer Questions',
  'Diagram/Graph-Based Questions','Numerical Problems','True/False Questions',
  'Fill in the Blanks','Match the Following','Essay Questions',
];

interface Props {
  questionTypes: QuestionType[];
  additionalInstructions: string;
  file: File | null;
  onChangeQuestionTypes: (v: QuestionType[]) => void;
  onChangeInstructions: (v: string) => void;
  onChangeFile: (f: File | null) => void;
  errors: { questionTypes?: string };
}

function Counter({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <div className="inline-flex items-center gap-2 bg-neutral-100 rounded-xl px-2.5 py-[7px] min-w-[80px]">
      <button type="button" onClick={() => onChange(Math.max(1, value - 1))}
        className="w-4 h-4 flex items-center justify-center text-neutral-600 hover:text-neutral-900 font-medium text-base leading-none select-none">
        −
      </button>
      <span className="flex-1 text-center text-[13px] font-semibold text-neutral-800">{value}</span>
      <button type="button" onClick={() => onChange(value + 1)}
        className="w-4 h-4 flex items-center justify-center text-neutral-600 hover:text-neutral-900 font-medium text-base leading-none select-none">
        +
      </button>
    </div>
  );
}

export default function Step2QuestionTypes({ questionTypes, additionalInstructions, file, onChangeQuestionTypes, onChangeInstructions, onChangeFile, errors }: Props) {
  const fileRef = useRef<HTMLInputElement>(null);
  const totalQ = questionTypes.reduce((s, q) => s + q.numberOfQuestions, 0);
  const totalM = questionTypes.reduce((s, q) => s + q.numberOfQuestions * q.marksPerQuestion, 0);

  const add = () => onChangeQuestionTypes([...questionTypes, { type: 'Short Questions', numberOfQuestions: 4, marksPerQuestion: 4 }]);
  const remove = (i: number) => onChangeQuestionTypes(questionTypes.filter((_, idx) => idx !== i));
  const update = (i: number, k: keyof QuestionType, v: string | number) =>
    onChangeQuestionTypes(questionTypes.map((q, idx) => idx === i ? { ...q, [k]: v } : q));

  return (
    <div className="space-y-5">
      {/* File Upload */}
      <div>
        <div
          onClick={() => fileRef.current?.click()}
          className="border-2 border-dashed border-neutral-300 rounded-2xl p-7 flex flex-col items-center justify-center cursor-pointer hover:border-[#F05A28] hover:bg-orange-50/20 transition-all"
        >
          <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center mb-2.5">
            <Upload size={18} className="text-neutral-400" strokeWidth={1.8} />
          </div>
          <p className="text-[13px] font-medium text-neutral-700">
            {file ? file.name : 'Choose a file or drag & drop it here'}
          </p>
          <p className="text-[11px] text-neutral-400 mt-0.5">JPEG, PNG, upto 10MB</p>
          <button type="button" onClick={e => { e.stopPropagation(); fileRef.current?.click(); }}
            className="mt-3 px-5 py-[7px] bg-white border border-neutral-200 rounded-lg text-[12px] font-medium text-neutral-700 hover:bg-neutral-50 transition-colors shadow-sm">
            Browse Files
          </button>
        </div>
        <p className="text-[11px] text-neutral-400 text-center mt-1.5">Upload images of your preferred document/image</p>
        <input ref={fileRef} type="file" accept="image/jpeg,image/png,application/pdf" className="hidden"
          onChange={e => onChangeFile(e.target.files?.[0] || null)} />
      </div>

      {/* Question Type Table */}
      <div>
        {/* Desktop header */}
        <div className="hidden md:grid gap-4 mb-2 px-1" style={{ gridTemplateColumns: '1fr 110px 90px 24px' }}>
          <span className="text-[12px] font-semibold text-neutral-500 uppercase tracking-wide">Question Type</span>
          <span className="text-[12px] font-semibold text-neutral-500 uppercase tracking-wide text-center">No. of Qs</span>
          <span className="text-[12px] font-semibold text-neutral-500 uppercase tracking-wide text-center">Marks</span>
          <span />
        </div>

        <div className="space-y-2.5">
          {questionTypes.map((qt, i) => (
            <div key={i} className="bg-white border border-neutral-200 rounded-xl p-3">
              {/* Desktop row */}
              <div className="hidden md:grid items-center gap-4" style={{ gridTemplateColumns: '1fr 110px 90px 24px' }}>
                <div className="relative">
                  <select value={qt.type} onChange={e => update(i, 'type', e.target.value)}
                    className="w-full appearance-none bg-white border border-neutral-200 rounded-xl px-3 py-[9px] text-[13px] text-neutral-700 focus:outline-none focus:ring-2 focus:ring-[#F05A28]/15 focus:border-[#F05A28] pr-8 transition-all">
                    {Q_TYPES.map(o => <option key={o}>{o}</option>)}
                  </select>
                  <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" />
                </div>
                <div className="flex justify-center">
                  <Counter value={qt.numberOfQuestions} onChange={v => update(i, 'numberOfQuestions', v)} />
                </div>
                <div className="flex justify-center">
                  <Counter value={qt.marksPerQuestion} onChange={v => update(i, 'marksPerQuestion', v)} />
                </div>
                <button type="button" onClick={() => remove(i)}
                  className="w-6 h-6 flex items-center justify-center hover:bg-neutral-100 rounded-lg transition-colors">
                  <X size={13} className="text-neutral-400" />
                </button>
              </div>

              {/* Mobile */}
              <div className="md:hidden space-y-2">
                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <select value={qt.type} onChange={e => update(i, 'type', e.target.value)}
                      className="w-full appearance-none bg-white border border-neutral-200 rounded-xl px-3 py-2 text-[13px] pr-8">
                      {Q_TYPES.map(o => <option key={o}>{o}</option>)}
                    </select>
                    <ChevronDown size={13} className="absolute right-2 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" />
                  </div>
                  <button type="button" onClick={() => remove(i)} className="p-1.5 hover:bg-neutral-100 rounded-lg">
                    <X size={13} className="text-neutral-400" />
                  </button>
                </div>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <p className="text-[11px] text-neutral-500 mb-1">No. of Questions</p>
                    <Counter value={qt.numberOfQuestions} onChange={v => update(i, 'numberOfQuestions', v)} />
                  </div>
                  <div className="flex-1">
                    <p className="text-[11px] text-neutral-500 mb-1">Marks</p>
                    <Counter value={qt.marksPerQuestion} onChange={v => update(i, 'marksPerQuestion', v)} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {errors.questionTypes && <p className="text-[11px] text-red-500 mt-1.5">{errors.questionTypes}</p>}

        <button type="button" onClick={add}
          className="mt-3 flex items-center gap-2 text-[13px] font-medium text-neutral-700 hover:text-neutral-900 transition-colors">
          <div className="w-[28px] h-[28px] bg-neutral-900 rounded-full flex items-center justify-center">
            <Plus size={13} className="text-white" />
          </div>
          Add Question Type
        </button>

        {/* Totals */}
        <div className="flex justify-end gap-5 mt-3 text-[13px]">
          <span className="text-neutral-600">Total Questions : <span className="font-bold text-neutral-900">{totalQ}</span></span>
          <span className="text-neutral-600">Total Marks : <span className="font-bold text-neutral-900">{totalM}</span></span>
        </div>
      </div>

      {/* Additional Info */}
      <div>
        <label className="block text-[13px] font-semibold text-neutral-800 mb-1.5">
          Additional Information <span className="text-neutral-400 font-normal">(For better output)</span>
        </label>
        <div className="relative">
          <textarea
            value={additionalInstructions}
            onChange={e => onChangeInstructions(e.target.value)}
            placeholder="e.g Generate a question paper for 3 hour exam duration..."
            rows={3}
            className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-[13px] bg-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#F05A28]/15 focus:border-[#F05A28] transition-all resize-none"
          />
          <button className="absolute bottom-3 right-3 p-1 hover:bg-neutral-100 rounded-lg transition-colors">
            <Mic size={13} className="text-neutral-400" />
          </button>
        </div>
      </div>
    </div>
  );
}
