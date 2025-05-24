'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';
import Header from '@/components/layout/Header';
import Step1BasicInfo from '@/components/create/Step1BasicInfo';
import Step2QuestionTypes from '@/components/create/Step2QuestionTypes';
import { assignmentsApi, buildFormData } from '@/lib/api';
import { CreateAssignmentStep1, QuestionType } from '@/types';
import { useWebSocket } from '@/hooks/useWebSocket';

const STEPS = ['Basic Info', 'Assignment Details'];

export default function CreateAssignmentPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { subscribe } = useWebSocket();

  // Step 1
  const [step1, setStep1] = useState<CreateAssignmentStep1>({
    title: '', subject: '', className: '', schoolName: 'Delhi Public School', dueDate: '',
  });
  const [step1Errors, setStep1Errors] = useState<Partial<Record<keyof CreateAssignmentStep1, string>>>({});

  // Step 2
  const [questionTypes, setQuestionTypes] = useState<QuestionType[]>([
    { type: 'Multiple Choice Questions', numberOfQuestions: 4, marksPerQuestion: 4 },
    { type: 'Short Questions', numberOfQuestions: 4, marksPerQuestion: 4 },
  ]);
  const [additionalInstructions, setAdditionalInstructions] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [step2Errors, setStep2Errors] = useState<{ questionTypes?: string }>({});

  const validateStep1 = () => {
    const errors: typeof step1Errors = {};
    if (!step1.title.trim()) errors.title = 'Title is required';
    setStep1Errors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateStep2 = () => {
    const errors: typeof step2Errors = {};
    if (questionTypes.length === 0) errors.questionTypes = 'Add at least one question type';
    for (const qt of questionTypes) {
      if (qt.numberOfQuestions < 1 || qt.marksPerQuestion < 1) {
        errors.questionTypes = 'All question types must have at least 1 question and 1 mark';
        break;
      }
    }
    setStep2Errors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNext = () => {
    if (step === 0 && validateStep1()) setStep(1);
  };

  const handleBack = () => {
    if (step === 0) router.push('/assignments');
    else setStep(step - 1);
  };

  const handleSubmit = async () => {
    if (!validateStep2()) return;
    setIsSubmitting(true);

    try {
      const formData = buildFormData({
        ...step1,
        questionTypes,
        additionalInstructions,
        file,
      });

      const res = await assignmentsApi.create(formData);
      const assignment = res.data.data;

      if (assignment?._id) {
        subscribe(assignment._id);
        toast.success('Assignment created! Generating questions...');
        router.push('/assignments');
      }
    } catch (error: unknown) {
      const msg = (error as { response?: { data?: { message?: string } } })?.response?.data?.message || 'Failed to create assignment';
      toast.error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <Header showBack backHref="/assignments" breadcrumb="Assignment" />

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-2xl mx-auto px-6 py-6">
          {/* Page title */}
          <div className="flex items-center gap-2 mb-5">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <div>
              <h1 className="text-[16px] font-bold text-neutral-900">Create Assignment</h1>
              <p className="text-[12px] text-neutral-500">Set up a new assignment for your students</p>
            </div>
          </div>

          {/* Progress bar */}
          <div className="flex gap-2 mb-6">
            {STEPS.map((s, i) => (
              <div
                key={s}
                className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                  i <= step ? 'bg-neutral-900' : 'bg-neutral-200'
                }`}
              />
            ))}
          </div>

          {/* Form card */}
          <div className="bg-white rounded-2xl border border-neutral-200 p-6 shadow-card">
            <div className="mb-5">
              <h2 className="text-[15px] font-bold text-neutral-900">
                {step === 0 ? 'Basic Information' : 'Assignment Details'}
              </h2>
              <p className="text-[12px] text-neutral-500 mt-0.5">
                {step === 0 ? 'General details about your assignment' : 'Basic information about your assignment'}
              </p>
            </div>

            {step === 0 ? (
              <Step1BasicInfo
                data={step1}
                onChange={(d) => setStep1((prev) => ({ ...prev, ...d }))}
                errors={step1Errors}
              />
            ) : (
              <Step2QuestionTypes
                questionTypes={questionTypes}
                additionalInstructions={additionalInstructions}
                file={file}
                onChangeQuestionTypes={setQuestionTypes}
                onChangeInstructions={setAdditionalInstructions}
                onChangeFile={setFile}
                errors={step2Errors}
              />
            )}
          </div>
        </div>
      </div>

      {/* Footer nav */}
      <div className="border-t border-neutral-200 bg-white px-6 py-4 flex items-center justify-between">
        <button
          onClick={handleBack}
          className="flex items-center gap-2 px-5 py-2.5 border border-neutral-200 rounded-full text-[13px] font-medium text-neutral-700 hover:bg-neutral-50 transition-colors"
        >
          <ArrowLeft size={14} />
          Previous
        </button>

        {step < STEPS.length - 1 ? (
          <button
            onClick={handleNext}
            className="flex items-center gap-2 px-6 py-2.5 bg-neutral-900 hover:bg-neutral-800 text-white rounded-full text-[13px] font-semibold transition-colors"
          >
            Next
            <ArrowRight size={14} />
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="flex items-center gap-2 px-6 py-2.5 bg-neutral-900 hover:bg-neutral-800 disabled:opacity-60 text-white rounded-full text-[13px] font-semibold transition-colors"
          >
            {isSubmitting ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full spinner" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles size={14} className="text-brand-orange" />
                Generate Paper
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
