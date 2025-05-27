'use client';
import { ArrowLeft, Bell, ChevronDown, LayoutGrid } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface HeaderProps {
  showBack?: boolean;
  backHref?: string;
  breadcrumb?: string;
  extra?: React.ReactNode;
}

export default function Header({ showBack = false, backHref = '/assignments', breadcrumb = 'Assignment', extra }: HeaderProps) {
  const router = useRouter();

  return (
    <header className="h-[56px] bg-white border-b border-neutral-200 flex items-center justify-between px-5 flex-shrink-0">
      <div className="flex items-center gap-2">
        {showBack && (
          <button
            onClick={() => router.push(backHref)}
            className="w-8 h-8 flex items-center justify-center hover:bg-neutral-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={17} className="text-neutral-500" />
          </button>
        )}
        <div className="flex items-center gap-1.5 text-neutral-400">
          <LayoutGrid size={14} strokeWidth={1.8} />
          <span className="text-[13px] text-neutral-400">{breadcrumb}</span>
        </div>
        {extra}
      </div>

      <div className="flex items-center gap-2">
        <button className="relative w-8 h-8 flex items-center justify-center hover:bg-neutral-100 rounded-lg transition-colors">
          <Bell size={17} strokeWidth={1.8} className="text-neutral-600" />
          <span className="absolute top-[7px] right-[7px] w-[7px] h-[7px] bg-red-500 rounded-full border-[1.5px] border-white" />
        </button>
        <button className="flex items-center gap-1.5 hover:bg-neutral-50 px-2 py-1.5 rounded-xl transition-colors">
          <div className="w-[28px] h-[28px] rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center flex-shrink-0">
            <span className="text-white text-[11px] font-bold">J</span>
          </div>
          <span className="text-[13px] font-medium text-neutral-700">John Doe</span>
          <ChevronDown size={13} className="text-neutral-400" />
        </button>
      </div>
    </header>
  );
}
