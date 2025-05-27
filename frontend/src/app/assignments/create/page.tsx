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

export default function Page() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [busy, setBusy] = useState(false);
  const { subscribe } = useWebSocket();

  const [s1, setS1] = useState<CreateAssignmentStep1>({
    title: '', subject: '', className: '', schoolName: 'Delhi Public School', dueDate: '',
  });
  const [s1Err, setS1Err] = useState<Partial<Record<keyof CreateAssignmentStep1, string>>>({});

  const [qTypes, setQTypes] = useState<QuestionType[]>([
    { type: 'Multiple Choice Questions', numberOfQuestions: 4, marksPerQuestion: 4 },
    { type: 'Short Questions',           numberOfQuestions: 4, marksPerQuestion: 4 },
  ]);
  const [info, setInfo] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [s2Err, setS2Err] = useState<{ questionTypes?: string }>({});

  const v1 = () => {
    const e: typeof s1Err = {};
    if (!s1.title.trim()) e.title = 'Required';
    setS1Err(e);
    return !Object.keys(e).length;
  };
  const v2 = () => {
    const e: typeof s2Err = {};
    if (!qTypes.length) e.questionTypes = 'Add at least one';
    for (const q of qTypes) if (q.numberOfQuestions < 1 || q.marksPerQuestion < 1) { e.questionTypes = 'Min 1 question & 1 mark each'; break; }
    setS2Err(e);
    return !Object.keys(e).length;
  };

  const submit = async () => {
    if (!v2()) return;
    setBusy(true);
    try {
      const fd = buildFormData({ ...s1, questionTypes: qTypes, additionalInstructions: info, file });
      const res = await assignmentsApi.create(fd);
      if (res.data.data?._id) {
        subscribe(res.data.data._id);
        toast.success('Assignment created! AI is generating…');
        router.push('/assignments');
      }
    } catch (err: unknown) {
      toast.error((err as { response?: { data?: { message?: string } } })?.response?.data?.message || 'Failed');
    } finally { setBusy(false); }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <Header showBack backHref="/assignments" breadcrumb="Assignment" />
      <div className="flex-1 overflow-y-auto">
        <div className="py-6 px-6" style={{ maxWidth: 720, margin: '0 auto' }}>

          {/* Page title */}
          <div className="flex items-center gap-2 mb-5">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <div>
              <h1 style={{ fontSize: 16, fontWeight: 700, color: '#18181B', lineHeight: 1 }}>Create Assignment</h1>
              <p style={{ fontSize: 12, color: '#71717A', marginTop: 3 }}>Set up a new assignment for your students</p>
            </div>
          </div>

          {/* Progress bar */}
          <div className="flex gap-[6px] mb-6">
            {[0,1].map(i => (
              <div key={i} className="flex-1 rounded-full transition-all duration-300"
                style={{ height: 5, background: i <= step ? '#18181B' : '#E4E4E7' }} />
            ))}
          </div>

          {/* Card */}
          <div className="bg-white rounded-[20px] border border-[#E4E4E7] p-6"
            style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
            <div className="mb-5">
              <h2 style={{ fontSize: 15, fontWeight: 700, color: '#18181B', lineHeight: 1 }}>Assignment Details</h2>
              <p style={{ fontSize: 12, color: '#71717A', marginTop: 4 }}>Basic information about your assignment</p>
            </div>

            {step === 0
              ? <Step1BasicInfo data={s1} onChange={d => setS1(p => ({ ...p, ...d }))} errors={s1Err} />
              : <Step2QuestionTypes questionTypes={qTypes} additionalInstructions={info} file={file}
                  onChangeQuestionTypes={setQTypes} onChangeInstructions={setInfo}
                  onChangeFile={setFile} errors={s2Err} />
            }
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-[#E4E4E7] bg-white px-6 py-4 flex items-center justify-between flex-shrink-0">
        <button onClick={() => step === 0 ? router.push('/assignments') : setStep(0)}
          className="flex items-center gap-2 border border-[#D4D4D8] rounded-full hover:bg-[#F4F4F5] transition-colors"
          style={{ fontSize: 13, fontWeight: 600, color: '#3F3F46', paddingLeft: 20, paddingRight: 20, paddingTop: 10, paddingBottom: 10 }}>
          <ArrowLeft size={13} /> Previous
        </button>

        {step < 1 ? (
          <button onClick={() => v1() && setStep(1)}
            className="flex items-center gap-2 bg-[#18181B] hover:bg-[#27272A] text-white rounded-full transition-colors"
            style={{ fontSize: 13, fontWeight: 600, paddingLeft: 24, paddingRight: 24, paddingTop: 10, paddingBottom: 10 }}>
            Next <ArrowRight size={13} />
          </button>
        ) : (
          <button onClick={submit} disabled={busy}
            className="flex items-center gap-2 bg-[#18181B] hover:bg-[#27272A] disabled:opacity-50 text-white rounded-full transition-colors"
            style={{ fontSize: 13, fontWeight: 600, paddingLeft: 24, paddingRight: 24, paddingTop: 10, paddingBottom: 10 }}>
            {busy ? <><div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full spin" />Generating…</>
              : <><Sparkles size={13} color="#F05A28" />Generate Paper</>}
          </button>
        )}
      </div>
    </div>
  );
}
