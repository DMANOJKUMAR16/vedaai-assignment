'use client';
import { useRouter } from 'next/navigation';

export default function EmptyState() {
  const router = useRouter();
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 fade-in">
      {/* Figma illustration - magnifier with X on document */}
      <svg width="220" height="180" viewBox="0 0 220 180" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-6">
        {/* Circle background */}
        <circle cx="110" cy="92" r="72" fill="#EBEBF0"/>
        {/* Small card (top right) */}
        <rect x="148" y="30" width="48" height="34" rx="7" fill="white" stroke="#E4E4E7" strokeWidth="1.5"/>
        <circle cx="160" cy="46" r="5" fill="#E4E4E7"/>
        <rect x="169" y="41" width="20" height="3" rx="1.5" fill="#E4E4E7"/>
        <rect x="169" y="47" width="14" height="3" rx="1.5" fill="#E4E4E7"/>
        {/* Main document */}
        <rect x="66" y="32" width="76" height="96" rx="7" fill="white" stroke="#E4E4E7" strokeWidth="1.5"/>
        <rect x="77" y="46" width="40" height="6" rx="3" fill="#27272A"/>
        <rect x="77" y="58" width="56" height="3.5" rx="1.75" fill="#E4E4E7"/>
        <rect x="77" y="65" width="48" height="3.5" rx="1.75" fill="#E4E4E7"/>
        <rect x="77" y="72" width="52" height="3.5" rx="1.75" fill="#E4E4E7"/>
        <rect x="77" y="79" width="44" height="3.5" rx="1.75" fill="#E4E4E7"/>
        <rect x="77" y="86" width="50" height="3.5" rx="1.75" fill="#E4E4E7"/>
        {/* Magnifier glass */}
        <circle cx="102" cy="108" r="30" fill="white" fillOpacity="0.92" stroke="#D4D4D8" strokeWidth="2"/>
        <circle cx="102" cy="108" r="22" fill="white" stroke="#EBEBF0" strokeWidth="1.5"/>
        {/* X circle */}
        <circle cx="102" cy="108" r="16" fill="#FEE2E2"/>
        <path d="M95 101l14 14M109 101l-14 14" stroke="#EF4444" strokeWidth="3" strokeLinecap="round"/>
        {/* Handle */}
        <line x1="122" y1="126" x2="135" y2="139" stroke="#A1A1AA" strokeWidth="5" strokeLinecap="round"/>
        {/* Sparkle blue */}
        <path d="M58 76L60.5 70L63 76L69 78.5L63 81L60.5 87L58 81L52 78.5Z" fill="#3B82F6" opacity="0.8"/>
        {/* Blue dot */}
        <circle cx="158" cy="120" r="4.5" fill="#3B82F6" opacity="0.55"/>
        {/* Pencil curl */}
        <path d="M60 58 Q56 48 68 45" stroke="#27272A" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
      </svg>

      <h3 style={{ fontSize: 18, fontWeight: 700, color: '#18181B', marginBottom: 8 }}>
        No assignments yet
      </h3>
      <p style={{ fontSize: 13, color: '#71717A', lineHeight: '20px', maxWidth: 340, marginBottom: 28 }}>
        Create your first assignment to start collecting and grading student submissions. You can set up rubrics, define marking criteria, and let AI assist with grading.
      </p>
      <button
        onClick={() => router.push('/assignments/create')}
        className="flex items-center gap-[7px] bg-[#18181B] hover:bg-[#27272A] text-white rounded-full px-7 transition-colors"
        style={{ fontSize: 13, fontWeight: 600, paddingTop: 11, paddingBottom: 11 }}>
        <span style={{ fontSize: 18, lineHeight: 1, marginTop: -1 }}>+</span>
        Create Your First Assignment
      </button>
    </div>
  );
}
