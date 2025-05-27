'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutGrid, Users, FileText, Sparkles, Clock, Settings } from 'lucide-react';

const nav = [
  { label: 'Home',             href: '/home',        icon: LayoutGrid },
  { label: 'My Groups',        href: '/groups',      icon: Users },
  { label: 'Assignments',      href: '/assignments', icon: FileText, badge: 10 },
  { label: "AI Teacher's Toolkit", href: '/toolkit', icon: Sparkles },
  { label: 'My Library',       href: '/library',     icon: Clock },
];

export default function Sidebar() {
  const path = usePathname();
  const router = useRouter();
  const active = (href: string) =>
    href === '/assignments' ? path.startsWith('/assignments') : path === href;

  return (
    <aside style={{ width: 220 }}
      className="bg-white h-full flex flex-col border-r border-[#E4E4E7] flex-shrink-0">

      {/* Logo */}
      <div className="px-5 py-[18px]">
        <Link href="/assignments" className="flex items-center gap-[9px]">
          <div className="w-[32px] h-[32px] rounded-[8px] bg-[#F05A28] flex items-center justify-center flex-shrink-0">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 3h4l5 10h-4L3 3z" fill="white" fillRule="evenodd"/>
            </svg>
          </div>
          <span style={{ fontSize: 17, fontWeight: 700, letterSpacing: '-0.3px', color: '#18181B', lineHeight: 1 }}>
            VedaAI
          </span>
        </Link>
      </div>

      {/* CTA */}
      <div className="px-4 pb-4">
        <button onClick={() => router.push('/assignments/create')}
          className="w-full flex items-center justify-center gap-[6px] bg-[#18181B] hover:bg-[#27272A] text-white rounded-[12px] py-[10px] transition-colors"
          style={{ fontSize: 13, fontWeight: 600 }}>
          <Sparkles size={13} color="#F05A28" />
          Create Assignment
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 space-y-[2px] overflow-y-auto">
        {nav.map(({ label, href, icon: Icon, badge }) => {
          const on = active(href);
          return (
            <Link key={label} href={href}
              className={`flex items-center gap-[10px] px-3 py-[9px] rounded-[10px] transition-colors ${
                on ? 'bg-[#F4F4F5] text-[#18181B]' : 'text-[#71717A] hover:bg-[#FAFAFA] hover:text-[#3F3F46]'
              }`}
              style={{ fontSize: 13, fontWeight: on ? 600 : 500 }}>
              <Icon size={15} strokeWidth={on ? 2.3 : 1.9}
                className={on ? 'text-[#18181B]' : 'text-[#A1A1AA]'} />
              <span className="flex-1">{label}</span>
              {badge && (
                <span className="bg-[#F05A28] text-white rounded-full px-[7px] py-[1px] leading-[16px]"
                  style={{ fontSize: 10, fontWeight: 700 }}>
                  {badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="mt-auto px-3 pb-4 pt-3 border-t border-[#F4F4F5]">
        <Link href="/settings"
          className="flex items-center gap-[10px] px-3 py-[9px] rounded-[10px] text-[#71717A] hover:bg-[#FAFAFA] hover:text-[#3F3F46] transition-colors"
          style={{ fontSize: 13, fontWeight: 500 }}>
          <Settings size={15} strokeWidth={1.9} className="text-[#A1A1AA]" />
          Settings
        </Link>
        {/* School card */}
        <div className="mt-1 flex items-center gap-[10px] px-3 py-[10px] bg-[#F9F9F9] rounded-[12px] border border-[#F0F0F0]">
          <div className="w-9 h-9 rounded-[10px] bg-gradient-to-br from-amber-400 to-[#F05A28] flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold" style={{ fontSize: 13 }}>D</span>
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-[#18181B] truncate" style={{ fontSize: 12, lineHeight: '16px' }}>Delhi Public School</p>
            <p className="text-[#71717A] truncate" style={{ fontSize: 11, lineHeight: '15px', marginTop: 1 }}>Bokaro Steel City</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
