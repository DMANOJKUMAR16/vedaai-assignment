'use client';
import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { MoreVertical, Eye, Trash2 } from 'lucide-react';
import { Assignment } from '@/types';
import { format } from 'date-fns';

interface AssignmentCardProps {
  assignment: Assignment;
  onDelete: (id: string) => void;
}

const statusColors: Record<Assignment['status'], string> = {
  pending: 'bg-amber-100 text-amber-700',
  processing: 'bg-blue-100 text-blue-700',
  completed: 'bg-green-100 text-green-700',
  failed: 'bg-red-100 text-red-700',
};

export default function AssignmentCard({ assignment, onDelete }: AssignmentCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return '—';
    try { return format(new Date(dateStr), 'dd-MM-yyyy'); }
    catch { return '—'; }
  };

  return (
    <div className="bg-white rounded-2xl border border-neutral-200 p-5 hover:shadow-card-hover transition-all duration-200 cursor-pointer relative group fade-in"
      onClick={() => assignment.status === 'completed' && router.push(`/assignments/${assignment._id}/output`)}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0 pr-2">
          <h3 className="text-[15px] font-bold text-neutral-900 underline truncate">{assignment.title}</h3>
          {assignment.subject && (
            <p className="text-[12px] text-neutral-500 mt-0.5">{assignment.subject}</p>
          )}
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          {assignment.status !== 'completed' && (
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${statusColors[assignment.status]}`}>
              {assignment.status.charAt(0).toUpperCase() + assignment.status.slice(1)}
            </span>
          )}
          <div ref={menuRef} className="relative">
            <button
              onClick={(e) => { e.stopPropagation(); setMenuOpen((v) => !v); }}
              className="p-1.5 hover:bg-neutral-100 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
            >
              <MoreVertical size={15} className="text-neutral-500" />
            </button>

            {menuOpen && (
              <div className="absolute right-0 top-8 bg-white border border-neutral-200 rounded-xl shadow-lg z-10 min-w-[150px] overflow-hidden fade-in">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setMenuOpen(false);
                    if (assignment.status === 'completed') {
                      router.push(`/assignments/${assignment._id}/output`);
                    }
                  }}
                  className="w-full flex items-center gap-2.5 px-4 py-2.5 text-[13px] text-neutral-700 hover:bg-neutral-50 transition-colors"
                >
                  <Eye size={14} />
                  View Assignment
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); setMenuOpen(false); onDelete(assignment._id); }}
                  className="w-full flex items-center gap-2.5 px-4 py-2.5 text-[13px] text-red-500 hover:bg-red-50 transition-colors"
                >
                  <Trash2 size={14} />
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-1 text-[12px] text-neutral-500">
        <span className="font-medium text-neutral-600">Assigned on</span>
        <span>: {formatDate(assignment.createdAt)}</span>
        {assignment.dueDate && (
          <>
            <span className="mx-2 text-neutral-300">|</span>
            <span className="font-medium text-neutral-600">Due</span>
            <span>: {formatDate(assignment.dueDate)}</span>
          </>
        )}
      </div>

      {/* Processing indicator */}
      {assignment.status === 'processing' && (
        <div className="mt-2">
          <div className="h-1 bg-neutral-100 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 rounded-full animate-pulse w-2/3" />
          </div>
        </div>
      )}
    </div>
  );
}
