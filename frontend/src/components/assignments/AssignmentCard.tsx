'use client';
import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { MoreVertical, Eye, Trash2, Loader2 } from 'lucide-react';
import { Assignment } from '@/types';
import { format } from 'date-fns';

interface Props { assignment: Assignment; onDelete: (id: string) => void; }

const statusDot: Record<Assignment['status'], string> = {
  pending: 'bg-amber-400',
  processing: 'bg-blue-400',
  completed: 'bg-green-400',
  failed: 'bg-red-400',
};

export default function AssignmentCard({ assignment, onDelete }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  const fmt = (d?: string) => {
    if (!d) return '—';
    try { return format(new Date(d), 'dd-MM-yyyy'); } catch { return '—'; }
  };

  const canView = assignment.status === 'completed';

  return (
    <div
      className="bg-white rounded-2xl border border-neutral-200 p-5 hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)] transition-all duration-200 cursor-pointer group relative"
      onClick={() => canView && router.push(`/assignments/${assignment._id}/output`)}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <h3 className={`text-[15px] font-bold text-neutral-900 leading-snug truncate ${canView ? 'underline' : ''}`}>
            {assignment.title}
          </h3>
          {assignment.subject && (
            <p className="text-[12px] text-neutral-400 mt-0.5 leading-snug">{assignment.subject}</p>
          )}
        </div>

        <div ref={menuRef} className="relative flex-shrink-0 flex items-center gap-1.5">
          {assignment.status === 'processing' && (
            <Loader2 size={13} className="text-blue-500 animate-spin" />
          )}
          <button
            onClick={e => { e.stopPropagation(); setMenuOpen(v => !v); }}
            className="w-7 h-7 flex items-center justify-center hover:bg-neutral-100 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
          >
            <MoreVertical size={15} className="text-neutral-400" />
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-8 bg-white border border-neutral-200 rounded-xl shadow-xl z-20 min-w-[160px] overflow-hidden">
              <button
                onClick={e => { e.stopPropagation(); setMenuOpen(false); canView && router.push(`/assignments/${assignment._id}/output`); }}
                className="w-full flex items-center gap-2.5 px-4 py-[11px] text-[13px] font-medium text-neutral-700 hover:bg-neutral-50 transition-colors"
              >
                <Eye size={14} className="text-neutral-500" />
                View Assignment
              </button>
              <div className="h-px bg-neutral-100" />
              <button
                onClick={e => { e.stopPropagation(); setMenuOpen(false); onDelete(assignment._id); }}
                className="w-full flex items-center gap-2.5 px-4 py-[11px] text-[13px] font-medium text-red-500 hover:bg-red-50 transition-colors"
              >
                <Trash2 size={14} />
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 flex items-center gap-0.5 flex-wrap">
        <span className="text-[12px] font-semibold text-neutral-700">Assigned on</span>
        <span className="text-[12px] text-neutral-500"> : {fmt(assignment.createdAt)}</span>
        {assignment.dueDate && (
          <>
            <span className="mx-3 text-neutral-300 text-[12px]">|</span>
            <span className="text-[12px] font-semibold text-neutral-700">Due</span>
            <span className="text-[12px] text-neutral-500"> : {fmt(assignment.dueDate)}</span>
          </>
        )}
      </div>

      {assignment.status === 'processing' && (
        <div className="mt-3 h-1 bg-neutral-100 rounded-full overflow-hidden">
          <div className="h-full bg-blue-500 rounded-full w-2/3 animate-pulse" />
        </div>
      )}

      {assignment.status === 'failed' && (
        <p className="mt-2 text-[11px] text-red-400 font-medium">Generation failed — try again</p>
      )}
    </div>
  );
}
