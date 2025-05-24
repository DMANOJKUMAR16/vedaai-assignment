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
  const [isLoading, setIsLoading] = useState(true);
  const [isRegenerating, setIsRegenerating] = useState(false);
  useWebSocket(id);

  const progress = generationProgress[id];

  useEffect(() => {
    const load = async () => {
      setIsLoading(true);
      const p = await fetchOutput(id);
      setPaper(p);
      setIsLoading(false);
    };
    load();
  }, [id, fetchOutput]);

  // Re-fetch when generation completes via WS
  useEffect(() => {
    if (progress?.status === 'completed') {
      fetchOutput(id).then(setPaper);
    }
  }, [progress?.status, id, fetchOutput]);

  const handleDownload = async () => {
    try {
      const { default: html2pdf } = await import('html2pdf.js');
      const element = document.querySelector('.print-paper') as HTMLElement;
      if (!element) return;

      const opt = {
        margin: [10, 10],
        filename: `question-paper-${id}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
      };

      toast.promise(html2pdf().set(opt).from(element).save(), {
        loading: 'Generating PDF...',
        success: 'PDF downloaded!',
        error: 'PDF generation failed',
      });
    } catch (e) {
      toast.error('Failed to generate PDF');
    }
  };

  const handleRegenerate = async () => {
    if (!confirm('Regenerate the question paper? This will replace the current one.')) return;
    setIsRegenerating(true);
    try {
      await regenerate(id);
      toast.success('Regeneration started!');
    } catch {
      toast.error('Failed to start regeneration');
    } finally {
      setIsRegenerating(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <Header showBack backHref="/assignments" breadcrumb="Create New" />

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-6 py-6">
          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <div className="flex flex-col items-center gap-3">
                <Loader2 size={32} className="text-neutral-400 animate-spin" />
                <p className="text-[13px] text-neutral-500">Loading question paper...</p>
              </div>
            </div>
          ) : progress && progress.status === 'processing' ? (
            <div className="bg-white rounded-2xl border border-neutral-200 p-8 text-center fade-in">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
                <Loader2 size={22} className="text-blue-600 animate-spin" />
              </div>
              <h3 className="text-[15px] font-bold text-neutral-900 mb-1">Generating Question Paper</h3>
              <p className="text-[13px] text-neutral-500 mb-4">{progress.message || 'Please wait...'}</p>
              <div className="h-2 bg-neutral-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-500 rounded-full transition-all duration-500"
                  style={{ width: `${progress.progress || 0}%` }}
                />
              </div>
              <p className="text-[11px] text-neutral-400 mt-2">{progress.progress || 0}%</p>
            </div>
          ) : !paper ? (
            <div className="bg-white rounded-2xl border border-neutral-200 p-8 text-center fade-in">
              <p className="text-[14px] text-neutral-500">No generated paper found for this assignment.</p>
            </div>
          ) : (
            <div className="fade-in">
              <QuestionPaper
                paper={paper}
                aiMessage={paper.aiMessage}
                onDownload={handleDownload}
              />

              {/* Action bar */}
              <div className="flex justify-end mt-4 no-print">
                <button
                  onClick={handleRegenerate}
                  disabled={isRegenerating}
                  className="flex items-center gap-2 px-5 py-2.5 border border-neutral-200 bg-white hover:bg-neutral-50 rounded-xl text-[13px] font-medium text-neutral-700 transition-colors"
                >
                  <RefreshCw size={14} className={isRegenerating ? 'animate-spin' : ''} />
                  Regenerate
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
