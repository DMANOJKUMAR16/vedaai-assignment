'use client';
import { useRouter } from 'next/navigation';
import { Plus } from 'lucide-react';

export default function EmptyState() {
  const router = useRouter();

  return (
    <div className="flex-1 flex items-center justify-center">
      <div className="flex flex-col items-center text-center max-w-sm px-4 fade-in">
        {/* Illustration */}
        <div className="w-52 h-44 relative mb-6">
          <svg viewBox="0 0 210 175" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            {/* Background circle */}
            <circle cx="105" cy="88" r="70" fill="#EBEBF0" />
            {/* Document */}
            <rect x="70" y="35" width="72" height="88" rx="6" fill="white" stroke="#E5E5E5" strokeWidth="1.5" />
            <rect x="79" y="48" width="38" height="5" rx="2.5" fill="#262626" />
            <rect x="79" y="60" width="54" height="3.5" rx="1.75" fill="#E5E5E5" />
            <rect x="79" y="68" width="46" height="3.5" rx="1.75" fill="#E5E5E5" />
            <rect x="79" y="76" width="50" height="3.5" rx="1.75" fill="#E5E5E5" />
            <rect x="79" y="84" width="42" height="3.5" rx="1.75" fill="#E5E5E5" />
            {/* Small card top right */}
            <rect x="118" y="28" width="44" height="32" rx="6" fill="white" stroke="#E5E5E5" strokeWidth="1.5" />
            <circle cx="128" cy="42" r="5" fill="#E5E5E5" />
            <rect x="136" y="38" width="18" height="3" rx="1.5" fill="#E5E5E5" />
            <rect x="136" y="44" width="12" height="3" rx="1.5" fill="#E5E5E5" />
            {/* Magnifier */}
            <circle cx="100" cy="100" r="28" fill="white" fillOpacity="0.9" stroke="#D4D4D4" strokeWidth="1.5" />
            <circle cx="100" cy="100" r="20" fill="white" stroke="#E5E5E5" strokeWidth="1.5" />
            {/* X mark */}
            <circle cx="100" cy="100" r="14" fill="#FEE2E2" />
            <path d="M94 94l12 12M106 94l-12 12" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
            {/* Magnifier handle */}
            <line x1="120" y1="118" x2="131" y2="129" stroke="#A3A3A3" strokeWidth="4" strokeLinecap="round" />
            {/* Sparkle */}
            <path d="M62 72 L64 68 L66 72 L70 74 L66 76 L64 80 L62 76 L58 74 Z" fill="#3B82F6" opacity="0.8" />
            {/* Dot */}
            <circle cx="148" cy="112" r="4" fill="#3B82F6" opacity="0.6" />
            {/* Pencil curl */}
            <path d="M63 55 Q60 45 70 42" stroke="#262626" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          </svg>
        </div>

        <h3 className="text-[18px] font-bold text-neutral-900 mb-2">No assignments yet</h3>
        <p className="text-[13px] text-neutral-500 leading-relaxed mb-8">
          Create your first assignment to start collecting and grading student submissions. You can set up rubrics, define marking criteria, and let AI assist with grading.
        </p>

        <button
          onClick={() => router.push('/assignments/create')}
          className="flex items-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white text-[13px] font-semibold px-6 py-3 rounded-full transition-colors duration-150 shadow-sm"
        >
          <Plus size={15} />
          Create Your First Assignment
        </button>
      </div>
    </div>
  );
}
