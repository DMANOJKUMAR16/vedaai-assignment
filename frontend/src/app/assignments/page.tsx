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

export default function AssignmentsPage() {
  const router = useRouter();
  const { assignments, isLoading, fetchAssignments, deleteAssignment } = useAssignmentStore();
  const [search, setSearch] = useState('');
  useWebSocket();

  useEffect(() => { fetchAssignments(); }, [fetchAssignments]);

  const filtered = assignments.filter((a) =>
    a.title.toLowerCase().includes(search.toLowerCase()) ||
    (a.subject || '').toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this assignment?')) return;
    try {
      await deleteAssignment(id);
      toast.success('Assignment deleted');
    } catch {
      toast.error('Failed to delete');
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <Header showBack breadcrumb="Assignment" />

      <div className="flex-1 overflow-y-auto">
        <div className="p-6">

          {/* Page title */}
          <div className="flex items-center gap-2 mb-5">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <div>
              <h1 className="text-[18px] font-bold text-neutral-900 leading-tight">Assignments</h1>
              <p className="text-[12px] text-neutral-500 leading-snug mt-0.5">Manage and create assignments for your classes.</p>
            </div>
          </div>

          {/* Filter & Search bar */}
          <div className="flex items-center justify-between gap-3 mb-5">
            <button className="flex items-center gap-1.5 text-[13px] font-medium text-neutral-500 hover:text-neutral-700 transition-colors py-2">
              <SlidersHorizontal size={14} strokeWidth={1.8} />
              Filter By
            </button>
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                placeholder="Search Assignment"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-8 pr-4 py-2 bg-white border border-neutral-200 rounded-xl text-[13px] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#F05A28]/20 focus:border-[#F05A28] transition-all w-[220px]"
              />
            </div>
          </div>

          {/* Content */}
          {isLoading ? (
            <div className="grid grid-cols-2 gap-4">
              {[1,2,3,4].map(i => (
                <div key={i} className="bg-white rounded-2xl border border-neutral-200 p-5 h-[100px] animate-pulse" />
              ))}
            </div>
          ) : filtered.length === 0 && !search ? (
            <EmptyState />
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center py-20 text-neutral-400">
              <Search size={28} className="mb-3 opacity-40" />
              <p className="text-[13px]">No assignments match &quot;{search}&quot;</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 pb-20">
              {filtered.map(a => (
                <AssignmentCard key={a._id} assignment={a} onDelete={handleDelete} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Floating create button */}
      {assignments.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-20" style={{ left: 'calc(220px + 50%)' }}>
          <button
            onClick={() => router.push('/assignments/create')}
            className="flex items-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white text-[13px] font-semibold px-6 py-[11px] rounded-full shadow-lg transition-all hover:shadow-xl"
          >
            <Plus size={14} />
            Create Assignment
          </button>
        </div>
      )}
    </div>
  );
}
