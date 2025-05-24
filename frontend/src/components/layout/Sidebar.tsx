'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutGrid, Users, FileText, BookOpen, History,
  Settings, Sparkles
} from 'lucide-react';

const navItems = [
  { label: 'Home', href: '/assignments', icon: LayoutGrid },
  { label: 'My Groups', href: '/groups', icon: Users },
  { label: 'Assignments', href: '/assignments', icon: FileText, badge: 10 },
  { label: 'AI Teacher\'s Toolkit', href: '/toolkit', icon: Sparkles },
  { label: 'My Library', href: '/library', icon: History },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const isActive = (href: string) => {
    if (href === '/assignments') return pathname === '/assignments' || pathname.startsWith('/assignments');
    return pathname === href;
  };

  return (
    <aside className="w-[220px] bg-white flex flex-col h-full border-r border-neutral-200 flex-shrink-0">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-neutral-100">
        <Link href="/assignments" className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-brand-orange rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">V</span>
          </div>
          <span className="font-bold text-[17px] text-neutral-900 tracking-tight">VedaAI</span>
        </Link>
      </div>

      {/* Create Assignment CTA */}
      <div className="px-4 py-4">
        <button
          onClick={() => router.push('/assignments/create')}
          className="w-full flex items-center justify-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white text-[13px] font-semibold px-4 py-2.5 rounded-xl transition-colors duration-150"
        >
          <Sparkles size={14} className="text-brand-orange" />
          Create Assignment
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-1 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-colors duration-150 ${
                active
                  ? 'bg-neutral-100 text-neutral-900'
                  : 'text-neutral-500 hover:bg-neutral-50 hover:text-neutral-700'
              }`}
            >
              <Icon size={16} className={active ? 'text-neutral-700' : 'text-neutral-400'} />
              <span>{item.label}</span>
              {item.badge && (
                <span className="ml-auto bg-brand-orange text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="px-3 py-3 border-t border-neutral-100 space-y-1">
        <Link
          href="/settings"
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium text-neutral-500 hover:bg-neutral-50 hover:text-neutral-700 transition-colors"
        >
          <Settings size={16} className="text-neutral-400" />
          Settings
        </Link>
        {/* School Card */}
        <div className="flex items-center gap-2.5 px-3 py-2.5 bg-neutral-50 rounded-xl mt-2">
          <div className="w-9 h-9 rounded-lg overflow-hidden flex-shrink-0 bg-neutral-200">
            <div className="w-full h-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
              <span className="text-white text-xs font-bold">D</span>
            </div>
          </div>
          <div className="min-w-0">
            <p className="text-[12px] font-semibold text-neutral-800 truncate">Delhi Public School</p>
            <p className="text-[11px] text-neutral-500 truncate">Bokaro Steel City</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
