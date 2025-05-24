'use client';
import { Bell, Menu } from 'lucide-react';
import Link from 'next/link';

export default function MobileHeader() {
  return (
    <header className="md:hidden bg-white border-b border-neutral-200 flex items-center justify-between px-4 py-3 sticky top-0 z-40">
      <Link href="/assignments" className="flex items-center gap-2">
        <div className="w-7 h-7 bg-brand-orange rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-xs">V</span>
        </div>
        <span className="font-bold text-[16px] text-neutral-900">VedaAI</span>
      </Link>
      <div className="flex items-center gap-2">
        <button className="relative p-2 hover:bg-neutral-100 rounded-lg">
          <Bell size={18} className="text-neutral-600" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>
        <div className="w-8 h-8 rounded-full overflow-hidden bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
          <span className="text-white text-xs font-bold">J</span>
        </div>
        <button className="p-2 hover:bg-neutral-100 rounded-lg">
          <Menu size={18} className="text-neutral-600" />
        </button>
      </div>
    </header>
  );
}
