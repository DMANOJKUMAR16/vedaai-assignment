'use client';
import { useRef } from 'react';
import { ChevronDown, X, Plus, Upload, Mic } from 'lucide-react';
import { QuestionType } from '@/types';

const QUESTION_TYPE_OPTIONS = [
  'Multiple Choice Questions',
  'Short Questions',
  'Long Answer Questions',
  'Diagram/Graph-Based Questions',
  'Numerical Problems',
  'True/False Questions',
  'Fill in the Blanks',
  'Match the Following',
  'Essay Questions',
];

interface Step2Props {
  questionTypes: QuestionType[];
  additionalInstructions: string;
  file: File | null;
  onChangeQuestionTypes: (qt: QuestionType[]) => void;
  onChangeInstructions: (v: string) => void;
  onChangeFile: (f: File | null) => void;
  errors: { questionTypes?: string };
}

const Counter = ({
  value, onChange, min = 1,
}: { value: number; onChange: (v: number) => void; min?: number }) => (
  <div className="flex items-center gap-2 bg-neutral-100 rounded-xl px-2 py-1.5">
    <button
      type="button"
      onClick={() => onChange(Math.max(min, value - 1))}
      className="w-5 h-5 flex items-center justify-center text-neutral-600 hover:text-neutral-900 text-lg leading-none"
    >
      −
    </button>
    <span className="text-[13px] font-semibold text-neutral-800 min-w-[20px] text-center">{value}</span>
    <button
      type="button"
      onClick={() => onChange(value + 1)}
      className="w-5 h-5 flex items-center justify-center text-neutral-600 hover:text-neutral-900 text-lg leading-none"
    >
      +
    </button>
  </div>
);

export default function Step2QuestionTypes({
  questionTypes, additionalInstructions, file,
  onChangeQuestionTypes, onChangeInstructions, onChangeFile, errors,
}: Step2Props) {
  const fileRef = useRef<HTMLInputElement>(null);
  const totalQuestions = questionTypes.reduce((s, qt) => s + qt.numberOfQuestions, 0);
  const totalMarks = questionTypes.reduce((s, qt) => s + qt.numberOfQuestions * qt.marksPerQuestion, 0);

  const addQuestionType = () => {
    onChangeQuestionTypes([
      ...questionTypes,
      { type: 'Short Questions', numberOfQuestions: 4, marksPerQuestion: 4 },
    ]);
  };

  const removeQuestionType = (i: number) => {
    onChangeQuestionTypes(questionTypes.filter((_, idx) => idx !== i));
  };

  const updateQuestionType = (i: number, field: keyof QuestionType, value: string | number) => {
    onChangeQuestionTypes(
      questionTypes.map((qt, idx) => (idx === i ? { ...qt, [field]: value } : qt))
    );
  };

  return (
    <div className="space-y-5">
      {/* File Upload */}
      <div className="space-y-1.5">
        <div
          onClick={() => fileRef.current?.click()}
          className="border-2 border-dashed border-neutral-300 rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer hover:border-brand-orange hover:bg-orange-50/30 transition-all"
        >
          <Upload size={24} className="text-neutral-400 mb-2" />
          <p className="text-[13px] font-medium text-neutral-700">
            {file ? file.name : 'Choose a file or drag & drop it here'}
          </p>
          <p className="text-[11px] text-neutral-400 mt-0.5">JPEG, PNG, upto 10MB</p>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); fileRef.current?.click(); }}
            className="mt-3 px-4 py-1.5 bg-white border border-neutral-200 rounded-lg text-[12px] font-medium text-neutral-700 hover:bg-neutral-50 transition-colors"
          >
            Browse Files
          </button>
        </div>
        <p className="text-[11px] text-neutral-400 text-center">Upload images of your preferred document/image</p>
        <input
          ref={fileRef}
          type="file"
          accept="image/jpeg,image/png,application/pdf,text/plain"
          className="hidden"
          onChange={(e) => onChangeFile(e.target.files?.[0] || null)}
        />
      </div>

      {/* Question Types */}
      <div className="space-y-3">
        {/* Desktop header row */}
        <div className="hidden md:grid grid-cols-[1fr_auto_auto] gap-4 items-center">
          <span className="text-[12px] font-semibold text-neutral-600 uppercase tracking-wide">Question Type</span>
          <span className="text-[12px] font-semibold text-neutral-600 uppercase tracking-wide text-center w-28">No. of Questions</span>
          <span className="text-[12px] font-semibold text-neutral-600 uppercase tracking-wide text-center w-24">Marks</span>
        </div>

        {questionTypes.map((qt, i) => (
          <div key={i} className="bg-white border border-neutral-200 rounded-xl p-3 space-y-3 md:space-y-0 md:grid md:grid-cols-[1fr_auto_auto] md:gap-4 md:items-center">
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <select
                  value={qt.type}
                  onChange={(e) => updateQuestionType(i, 'type', e.target.value)}
                  className="w-full appearance-none bg-white border border-neutral-200 rounded-xl px-3 py-2 text-[13px] text-neutral-700 focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange pr-8 transition-all"
                >
                  {QUESTION_TYPE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" />
              </div>
              <button
                type="button"
                onClick={() => removeQuestionType(i)}
                className="p-1.5 hover:bg-neutral-100 rounded-lg transition-colors"
              >
                <X size={14} className="text-neutral-400" />
              </button>
            </div>

            <div className="flex items-center gap-6 md:justify-end">
              <div className="flex-1 md:flex-none">
                <p className="text-[11px] text-neutral-500 mb-1 md:hidden">No. of Questions</p>
                <Counter
                  value={qt.numberOfQuestions}
                  onChange={(v) => updateQuestionType(i, 'numberOfQuestions', v)}
                />
              </div>
              <div className="flex-1 md:flex-none">
                <p className="text-[11px] text-neutral-500 mb-1 md:hidden">Marks</p>
                <Counter
                  value={qt.marksPerQuestion}
                  onChange={(v) => updateQuestionType(i, 'marksPerQuestion', v)}
                />
              </div>
            </div>
          </div>
        ))}

        {errors.questionTypes && (
          <p className="text-[11px] text-red-500">{errors.questionTypes}</p>
        )}

        <button
          type="button"
          onClick={addQuestionType}
          className="flex items-center gap-2 text-[13px] font-medium text-neutral-700 hover:text-neutral-900 transition-colors"
        >
          <div className="w-7 h-7 bg-neutral-900 rounded-full flex items-center justify-center">
            <Plus size={14} className="text-white" />
          </div>
          Add Question Type
        </button>

        {/* Totals */}
        <div className="flex justify-end gap-6 text-[13px]">
          <span className="text-neutral-600">
            Total Questions : <span className="font-semibold text-neutral-900">{totalQuestions}</span>
          </span>
          <span className="text-neutral-600">
            Total Marks : <span className="font-semibold text-neutral-900">{totalMarks}</span>
          </span>
        </div>
      </div>

      {/* Additional Instructions */}
      <div className="space-y-1.5">
        <label className="text-[13px] font-semibold text-neutral-800">
          Additional Information <span className="text-neutral-400 font-normal">(For better output)</span>
        </label>
        <div className="relative">
          <textarea
            value={additionalInstructions}
            onChange={(e) => onChangeInstructions(e.target.value)}
            placeholder="e.g Generate a question paper for 3 hour exam duration..."
            rows={3}
            className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-[13px] bg-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all resize-none"
          />
          <button className="absolute bottom-3 right-3 p-1 hover:bg-neutral-100 rounded-lg transition-colors">
            <Mic size={14} className="text-neutral-400" />
          </button>
        </div>
      </div>
    </div>
  );
}
