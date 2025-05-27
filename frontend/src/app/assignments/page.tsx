'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, SlidersHorizontal, Plus } from 'lucide-react';
import toast from 'react-hot-toast';
import Header from '@/components/layout/Header';
import AssignmentCard from '@/components/assignments/AssignmentCard';
import EmptyState from '@/components/assignments/EmptyState';
import { useAssignmentStore } from '@/store/assignmentStore';
import { useWebSocket } from '@/hooks/useWebSocket';

export default function Page() {
  const router = useRouter();
  const { assignments, isLoading, fetchAssignments, deleteAssignment } = useAssignmentStore();
  const [q, setQ] = useState('');
  useWebSocket();
  useEffect(() => { fetchAssignments(); }, [fetchAssignments]);

  const filtered = assignments.filter(a =>
    a.title.toLowerCase().includes(q.toLowerCase()) ||
    (a.subject || '').toLowerCase().includes(q.toLowerCase())
  );

  const del = async (id: string) => {
    if (!confirm('Delete this assignment?')) return;
    try { await deleteAssignment(id); toast.success('Deleted'); }
    catch { toast.error('Failed to delete'); }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <Header showBack breadcrumb="Assignment" />
      <div className="flex-1 overflow-y-auto">
        <div className="p-6">
          {/* Title row */}
          <div className="flex items-center gap-[8px] mb-5">
            <div className="w-2 h-2 rounded-full bg-green-500 pulse-dot" />
            <div>
              <h1 style={{ fontSize: 18, fontWeight: 700, color: '#18181B', lineHeight: 1 }}>Assignments</h1>
              <p style={{ fontSize: 12, color: '#71717A', marginTop: 3 }}>Manage and create assignments for your classes.</p>
            </div>
          </div>

          {/* Toolbar */}
          <div className="flex items-center justify-between mb-5">
            <button className="flex items-center gap-[6px] text-[#71717A] hover:text-[#3F3F46] transition-colors"
              style={{ fontSize: 13, fontWeight: 500 }}>
              <SlidersHorizontal size={13} strokeWidth={1.8} /> Filter By
            </button>
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A1A1AA]" />
              <input type="text" placeholder="Search Assignment" value={q}
                onChange={e => setQ(e.target.value)}
                className="pl-8 pr-4 py-[8px] bg-white border border-[#E4E4E7] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#F05A28]/20 focus:border-[#F05A28] transition-all"
                style={{ fontSize: 13, color: '#18181B', width: 210 }} />
            </div>
          </div>

          {/* Grid */}
          {isLoading ? (
            <div className="grid grid-cols-2 gap-4">
              {[1,2,3,4].map(i => <div key={i} className="bg-white rounded-[16px] border border-[#E4E4E7] h-24 animate-pulse" />)}
            </div>
          ) : !q && filtered.length === 0 ? (
            <EmptyState />
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center py-20 text-[#A1A1AA]">
              <Search size={28} className="mb-3 opacity-40" />
              <p style={{ fontSize: 13 }}>No assignments match &quot;{q}&quot;</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 pb-24">
              {filtered.map(a => <AssignmentCard key={a._id} assignment={a} onDelete={del} />)}
            </div>
          )}
        </div>
      </div>

      {/* FAB */}
      {assignments.length > 0 && (
        <div className="fixed bottom-6 z-30" style={{ left: 'calc(220px + 50% - 80px)' }}>
          <button onClick={() => router.push('/assignments/create')}
            className="flex items-center gap-[7px] bg-[#18181B] hover:bg-[#27272A] text-white rounded-full shadow-lg hover:shadow-xl transition-all"
            style={{ fontSize: 13, fontWeight: 600, paddingLeft: 22, paddingRight: 22, paddingTop: 12, paddingBottom: 12 }}>
            <Plus size={14} /> Create Assignment
          </button>
        </div>
      )}
    </div>
  );
}
