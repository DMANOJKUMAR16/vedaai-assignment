'use client';
import { ArrowLeft, Bell, ChevronDown, LayoutGrid } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface HeaderProps {
  showBack?: boolean;
  backLabel?: string;
  backHref?: string;
  breadcrumb?: string;
}

export default function Header({ showBack = false, backLabel = 'Assignment', backHref = '/assignments', breadcrumb }: HeaderProps) {
  const router = useRouter();

  return (
    <header className="h-14 bg-white border-b border-neutral-200 flex items-center justify-between px-6 flex-shrink-0">
      <div className="flex items-center gap-3">
        {showBack && (
          <button
            onClick={() => router.push(backHref)}
            className="p-1.5 hover:bg-neutral-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={18} className="text-neutral-500" />
          </button>
        )}
        <div className="flex items-center gap-2 text-neutral-400 text-[13px]">
          <LayoutGrid size={15} />
          <span>{breadcrumb || backLabel}</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="relative p-2 hover:bg-neutral-100 rounded-lg transition-colors">
          <Bell size={18} className="text-neutral-600" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>
        <button className="flex items-center gap-2 hover:bg-neutral-50 px-3 py-1.5 rounded-xl transition-colors">
          <div className="w-7 h-7 rounded-full overflow-hidden bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
            <span className="text-white text-xs font-bold">J</span>
          </div>
          <span className="text-[13px] font-medium text-neutral-700">John Doe</span>
          <ChevronDown size={14} className="text-neutral-400" />
        </button>
      </div>
    </header>
  );
}
