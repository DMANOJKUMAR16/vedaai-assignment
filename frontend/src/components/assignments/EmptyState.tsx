'use client';
import { useRouter } from 'next/navigation';
import { Plus } from 'lucide-react';

export default function EmptyState() {
  const router = useRouter();
  return (
    <div className="flex-1 flex items-center justify-center min-h-[60vh]">
      <div className="flex flex-col items-center text-center max-w-[340px] px-4 fade-in">
        {/* Illustration */}
        <div className="w-48 h-40 mb-7 relative">
          <svg viewBox="0 0 192 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <circle cx="96" cy="80" r="65" fill="#EBEBF0"/>
            {/* Back card */}
            <rect x="112" y="24" width="42" height="30" rx="6" fill="white" stroke="#E5E5E5" strokeWidth="1.5"/>
            <circle cx="121" cy="38" r="4.5" fill="#E5E5E5"/>
            <rect x="128" y="34" width="18" height="2.5" rx="1.25" fill="#E5E5E5"/>
            <rect x="128" y="39" width="12" height="2.5" rx="1.25" fill="#E5E5E5"/>
            {/* Document */}
            <rect x="60" y="30" width="70" height="86" rx="6" fill="white" stroke="#E5E5E5" strokeWidth="1.5"/>
            <rect x="69" y="42" width="36" height="5" rx="2.5" fill="#262626"/>
            <rect x="69" y="53" width="52" height="3" rx="1.5" fill="#E5E5E5"/>
            <rect x="69" y="60" width="44" height="3" rx="1.5" fill="#E5E5E5"/>
            <rect x="69" y="67" width="48" height="3" rx="1.5" fill="#E5E5E5"/>
            <rect x="69" y="74" width="40" height="3" rx="1.5" fill="#E5E5E5"/>
            {/* Magnifier */}
            <circle cx="90" cy="92" r="26" fill="white" fillOpacity="0.95" stroke="#D4D4D4" strokeWidth="1.5"/>
            <circle cx="90" cy="92" r="18" fill="white" stroke="#EBEBF0" strokeWidth="1.5"/>
            <circle cx="90" cy="92" r="13" fill="#FEE2E2"/>
            <path d="M84 86l12 12M96 86L84 98" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round"/>
            <line x1="108" y1="109" x2="119" y2="120" stroke="#A3A3A3" strokeWidth="4" strokeLinecap="round"/>
            {/* Sparkle */}
            <path d="M55 65L57 61L59 65L63 67L59 69L57 73L55 69L51 67Z" fill="#3B82F6" opacity="0.85"/>
            <circle cx="140" cy="104" r="4" fill="#3B82F6" opacity="0.55"/>
            {/* Pencil swirl */}
            <path d="M55 48 Q51 40 62 38" stroke="#262626" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
          </svg>
        </div>

        <h3 className="text-[18px] font-bold text-neutral-900 mb-2 leading-tight">No assignments yet</h3>
        <p className="text-[13px] text-neutral-500 leading-relaxed mb-8">
          Create your first assignment to start collecting and grading student submissions. You can set up rubrics, define marking criteria, and let AI assist with grading.
        </p>

        <button
          onClick={() => router.push('/assignments/create')}
          className="flex items-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white text-[13px] font-semibold px-6 py-[11px] rounded-full transition-colors shadow-sm"
        >
          <Plus size={14}/>
          Create Your First Assignment
        </button>
      </div>
    </div>
  );
}
