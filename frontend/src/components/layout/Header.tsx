'use client';
import { ArrowLeft, Bell, ChevronDown, LayoutGrid } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface P { showBack?: boolean; backHref?: string; breadcrumb?: string; }

export default function Header({ showBack, backHref = '/assignments', breadcrumb = 'Assignment' }: P) {
  const router = useRouter();
  return (
    <header className="h-14 bg-white border-b border-[#E4E4E7] flex items-center justify-between px-5 flex-shrink-0">
      <div className="flex items-center gap-2">
        {showBack && (
          <button onClick={() => router.push(backHref)}
            className="w-8 h-8 flex items-center justify-center hover:bg-[#F4F4F5] rounded-[8px] transition-colors mr-1">
            <ArrowLeft size={16} className="text-[#71717A]" />
          </button>
        )}
        <div className="flex items-center gap-[6px] text-[#A1A1AA]">
          <LayoutGrid size={13} strokeWidth={1.8} />
          <span style={{ fontSize: 13, color: '#A1A1AA' }}>{breadcrumb}</span>
        </div>
      </div>
      <div className="flex items-center gap-[6px]">
        <button className="relative w-8 h-8 flex items-center justify-center hover:bg-[#F4F4F5] rounded-[8px] transition-colors">
          <Bell size={16} strokeWidth={1.8} className="text-[#52525B]" />
          <span className="absolute top-[7px] right-[7px] w-[7px] h-[7px] bg-red-500 rounded-full border-[1.5px] border-white" />
        </button>
        <button className="flex items-center gap-[7px] hover:bg-[#F4F4F5] pl-2 pr-2 py-[5px] rounded-[10px] transition-colors">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-amber-400 to-[#F05A28] flex items-center justify-center">
            <span className="text-white font-bold" style={{ fontSize: 11 }}>J</span>
          </div>
          <span style={{ fontSize: 13, fontWeight: 500, color: '#3F3F46' }}>John Doe</span>
          <ChevronDown size={12} className="text-[#A1A1AA]" />
        </button>
      </div>
    </header>
  );
}
