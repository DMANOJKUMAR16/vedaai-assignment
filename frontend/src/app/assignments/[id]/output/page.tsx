'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { RefreshCw, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import Header from '@/components/layout/Header';
import QuestionPaper from '@/components/output/QuestionPaper';
import { useAssignmentStore } from '@/store/assignmentStore';
import { useWebSocket } from '@/hooks/useWebSocket';
import { GeneratedPaper } from '@/types';

export default function OutputPage() {
  const { id } = useParams<{ id: string }>();
  const { fetchOutput, regenerate, generationProgress } = useAssignmentStore();
  const [paper, setPaper] = useState<GeneratedPaper | null>(null);
  const [loading, setLoading] = useState(true);
  const [regen, setRegen] = useState(false);
  useWebSocket(id);
  const prog = generationProgress[id];

  useEffect(() => {
    setLoading(true);
    fetchOutput(id).then(p => { setPaper(p); setLoading(false); });
  }, [id, fetchOutput]);

  useEffect(() => {
    if (prog?.status === 'completed') fetchOutput(id).then(setPaper);
  }, [prog?.status, id, fetchOutput]);

  const download = async () => {
    try {
      const { default: h2p } = await import('html2pdf.js');
      const el = document.querySelector('.print-paper') as HTMLElement;
      if (!el) return;
      toast.promise(
        h2p().set({ margin:[10,10], filename:`question-paper.pdf`, image:{type:'jpeg',quality:.98},
          html2canvas:{scale:2,useCORS:true}, jsPDF:{unit:'mm',format:'a4',orientation:'portrait'} })
          .from(el).save(),
        { loading:'Generating PDF…', success:'PDF downloaded!', error:'PDF failed' }
      );
    } catch { toast.error('PDF failed'); }
  };

  const handleRegen = async () => {
    if (!confirm('Regenerate? This will replace the current paper.')) return;
    setRegen(true);
    try { await regenerate(id); toast.success('Regeneration started!'); }
    catch { toast.error('Failed'); }
    finally { setRegen(false); }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <Header showBack backHref="/assignments" breadcrumb="Create New" />
      <div className="flex-1 overflow-y-auto">
        <div className="py-6 px-6" style={{ maxWidth: 860, margin: '0 auto' }}>
          {loading ? (
            <div className="flex flex-col items-center justify-center py-24">
              <Loader2 size={32} className="text-[#A1A1AA] spin mb-3" />
              <p style={{ fontSize: 13, color: '#71717A' }}>Loading question paper…</p>
            </div>
          ) : prog?.status === 'processing' ? (
            <div className="bg-white rounded-[20px] border border-[#E4E4E7] p-10 text-center fade-in">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
                <Loader2 size={22} className="text-blue-600 spin" />
              </div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: '#18181B', marginBottom: 6 }}>Generating Question Paper</h3>
              <p style={{ fontSize: 13, color: '#71717A', marginBottom: 16 }}>{prog.message || 'Please wait…'}</p>
              <div className="h-2 bg-[#F4F4F5] rounded-full overflow-hidden max-w-xs mx-auto">
                <div className="h-full bg-blue-500 rounded-full transition-all duration-500" style={{ width: `${prog.progress}%` }} />
              </div>
              <p style={{ fontSize: 11, color: '#A1A1AA', marginTop: 8 }}>{prog.progress}%</p>
            </div>
          ) : !paper ? (
            <div className="bg-white rounded-[20px] border border-[#E4E4E7] p-10 text-center">
              <p style={{ fontSize: 14, color: '#71717A' }}>No generated paper found.</p>
            </div>
          ) : (
            <div className="fade-in">
              <QuestionPaper paper={paper} aiMessage={paper.aiMessage} onDownload={download} />
              <div className="flex justify-end mt-4 no-print">
                <button onClick={handleRegen} disabled={regen}
                  className="flex items-center gap-2 bg-white border border-[#E4E4E7] hover:bg-[#FAFAFA] rounded-[12px] transition-colors"
                  style={{ fontSize: 13, fontWeight: 500, color: '#3F3F46', padding: '9px 18px' }}>
                  <RefreshCw size={13} className={regen ? 'spin' : ''} /> Regenerate
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
