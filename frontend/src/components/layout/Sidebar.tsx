'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutGrid, Users, FileText, BookOpen, History, Settings, Sparkles } from 'lucide-react';

const navItems = [
  { label: 'Home', href: '/home', icon: LayoutGrid },
  { label: 'My Groups', href: '/groups', icon: Users },
  { label: 'Assignments', href: '/assignments', icon: FileText, badge: 10 },
  { label: 'AI Teacher\'s Toolkit', href: '/toolkit', icon: Sparkles },
  { label: 'My Library', href: '/library', icon: History },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const isActive = (href: string) =>
    href === '/assignments'
      ? pathname.startsWith('/assignments')
      : pathname === href;

  return (
    <aside className="w-[220px] bg-white flex flex-col h-full border-r border-neutral-200 flex-shrink-0">
      {/* Logo */}
      <div className="px-5 pt-5 pb-4">
        <Link href="/assignments" className="flex items-center gap-2">
          <div className="w-[30px] h-[30px] bg-[#F05A28] rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-[13px]">V</span>
          </div>
          <span className="font-bold text-[18px] text-neutral-900 tracking-tight leading-none">VedaAI</span>
        </Link>
      </div>

      {/* Create Assignment CTA */}
      <div className="px-4 pb-4">
        <button
          onClick={() => router.push('/assignments/create')}
          className="w-full flex items-center justify-center gap-1.5 bg-neutral-900 hover:bg-neutral-800 text-white text-[13px] font-semibold px-4 py-[10px] rounded-xl transition-colors duration-150"
        >
          <Sparkles size={13} className="text-[#F05A28]" />
          Create Assignment
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-2.5 px-3 py-[10px] rounded-xl text-[13px] font-medium transition-colors duration-150 ${
                active ? 'bg-neutral-100 text-neutral-900' : 'text-neutral-500 hover:bg-neutral-50 hover:text-neutral-700'
              }`}
            >
              <Icon size={16} strokeWidth={active ? 2.2 : 1.8} className={active ? 'text-neutral-800' : 'text-neutral-400'} />
              <span>{item.label}</span>
              {item.badge && (
                <span className="ml-auto bg-[#F05A28] text-white text-[10px] font-bold px-[6px] py-[1px] rounded-full min-w-[20px] text-center leading-[16px]">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="px-3 pt-2 pb-3 border-t border-neutral-100 mt-auto">
        <Link
          href="/settings"
          className="flex items-center gap-2.5 px-3 py-[10px] rounded-xl text-[13px] font-medium text-neutral-500 hover:bg-neutral-50 hover:text-neutral-700 transition-colors"
        >
          <Settings size={16} strokeWidth={1.8} className="text-neutral-400" />
          Settings
        </Link>
        {/* School Card */}
        <div className="flex items-center gap-2.5 px-3 py-[10px] bg-neutral-50 rounded-xl mt-1">
          <div className="w-9 h-9 rounded-xl overflow-hidden flex-shrink-0 bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
            <span className="text-white text-xs font-bold">D</span>
          </div>
          <div className="min-w-0">
            <p className="text-[12px] font-semibold text-neutral-800 truncate leading-tight">Delhi Public School</p>
            <p className="text-[11px] text-neutral-500 truncate leading-tight mt-0.5">Bokaro Steel City</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
