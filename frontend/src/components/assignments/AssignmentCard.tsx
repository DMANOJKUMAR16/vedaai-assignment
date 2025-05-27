'use client';
import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { MoreVertical, Eye, Trash2, Loader2 } from 'lucide-react';
import { Assignment } from '@/types';
import { format } from 'date-fns';

interface P { assignment: Assignment; onDelete: (id: string) => void; }

export default function AssignmentCard({ assignment, onDelete }: P) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  const fmt = (d?: string) => { try { return d ? format(new Date(d), 'dd-MM-yyyy') : '—'; } catch { return '—'; } };
  const done = assignment.status === 'completed';

  return (
    <div
      onClick={() => done && router.push(`/assignments/${assignment._id}/output`)}
      className="bg-white rounded-[16px] border border-[#E4E4E7] p-5 group relative transition-shadow hover:shadow-[0_4px_20px_rgba(0,0,0,0.08)] cursor-pointer">
      
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <h3 className={`text-[#18181B] truncate ${done ? 'underline' : ''}`}
            style={{ fontSize: 15, fontWeight: 700, lineHeight: '22px' }}>
            {assignment.title}
          </h3>
          {assignment.subject && (
            <p className="text-[#A1A1AA] truncate mt-[2px]" style={{ fontSize: 12 }}>{assignment.subject}</p>
          )}
        </div>

        <div ref={ref} className="flex items-center gap-1.5 flex-shrink-0">
          {assignment.status === 'processing' && <Loader2 size={13} className="text-blue-500 spin" />}
          <button
            onClick={e => { e.stopPropagation(); setOpen(v => !v); }}
            className="w-7 h-7 flex items-center justify-center hover:bg-[#F4F4F5] rounded-[8px] transition-colors opacity-0 group-hover:opacity-100">
            <MoreVertical size={14} className="text-[#A1A1AA]" />
          </button>
          {open && (
            <div className="absolute right-4 top-12 bg-white border border-[#E4E4E7] rounded-[12px] shadow-[0_8px_30px_rgba(0,0,0,0.12)] z-20 overflow-hidden min-w-[160px]">
              <button
                onClick={e => { e.stopPropagation(); setOpen(false); done && router.push(`/assignments/${assignment._id}/output`); }}
                className="w-full flex items-center gap-[10px] px-4 py-[11px] text-[#3F3F46] hover:bg-[#FAFAFA] transition-colors"
                style={{ fontSize: 13, fontWeight: 500 }}>
                <Eye size={13} className="text-[#71717A]" /> View Assignment
              </button>
              <div className="h-px bg-[#F4F4F5]" />
              <button
                onClick={e => { e.stopPropagation(); setOpen(false); onDelete(assignment._id); }}
                className="w-full flex items-center gap-[10px] px-4 py-[11px] text-red-500 hover:bg-red-50 transition-colors"
                style={{ fontSize: 13, fontWeight: 500 }}>
                <Trash2 size={13} /> Delete
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 flex items-center flex-wrap gap-1" style={{ fontSize: 12 }}>
        <span style={{ fontWeight: 600, color: '#52525B' }}>Assigned on</span>
        <span className="text-[#71717A]"> : {fmt(assignment.createdAt)}</span>
        {assignment.dueDate && (
          <>
            <span className="mx-2 text-[#D4D4D8]">|</span>
            <span style={{ fontWeight: 600, color: '#52525B' }}>Due</span>
            <span className="text-[#71717A]"> : {fmt(assignment.dueDate)}</span>
          </>
        )}
      </div>

      {assignment.status === 'processing' && (
        <div className="mt-3 h-[3px] bg-[#F4F4F5] rounded-full overflow-hidden">
          <div className="h-full bg-blue-500 rounded-full animate-pulse" style={{ width: '65%' }} />
        </div>
      )}
      {assignment.status === 'failed' && (
        <p className="mt-2 text-red-400" style={{ fontSize: 11, fontWeight: 500 }}>Generation failed</p>
      )}
    </div>
  );
}
