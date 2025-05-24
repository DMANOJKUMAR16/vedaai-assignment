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
  const [deletingId, setDeletingId] = useState<string | null>(null);
  useWebSocket(); // connect global WS

  useEffect(() => {
    fetchAssignments();
  }, [fetchAssignments]);

  const filtered = assignments.filter((a) =>
    a.title.toLowerCase().includes(search.toLowerCase()) ||
    (a.subject || '').toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this assignment? This cannot be undone.')) return;
    setDeletingId(id);
    try {
      await deleteAssignment(id);
      toast.success('Assignment deleted');
    } catch {
      toast.error('Failed to delete assignment');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <Header showBack breadcrumb="Assignment" />

      <div className="flex-1 overflow-y-auto">
        <div className="p-6">
          {/* Page header */}
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 rounded-full bg-green-500 pulse-dot" />
            <div>
              <h1 className="text-[18px] font-bold text-neutral-900">Assignments</h1>
              <p className="text-[12px] text-neutral-500">Manage and create assignments for your classes.</p>
            </div>
          </div>

          {/* Filter & Search */}
          <div className="flex items-center justify-between gap-4 mb-5">
            <button className="flex items-center gap-2 text-[13px] text-neutral-500 hover:text-neutral-700 transition-colors">
              <SlidersHorizontal size={14} />
              Filter By
            </button>
            <div className="relative flex-1 max-w-xs">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                placeholder="Search Assignment"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-white border border-neutral-200 rounded-xl text-[13px] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all"
              />
            </div>
          </div>

          {/* Content */}
          {isLoading ? (
            <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white rounded-2xl border border-neutral-200 p-5 animate-pulse h-24" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            search ? (
              <div className="flex flex-col items-center py-16 text-neutral-400 fade-in">
                <Search size={32} className="mb-3 opacity-40" />
                <p className="text-[14px]">No assignments match &quot;{search}&quot;</p>
              </div>
            ) : (
              <EmptyState />
            )
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {filtered.map((assignment) => (
                <AssignmentCard
                  key={assignment._id}
                  assignment={assignment}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Floating create button */}
      {assignments.length > 0 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
          <button
            onClick={() => router.push('/assignments/create')}
            className="flex items-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white text-[13px] font-semibold px-6 py-3 rounded-full shadow-lg transition-all hover:shadow-xl"
          >
            <Plus size={15} />
            Create Assignment
          </button>
        </div>
      )}
    </div>
  );
}
