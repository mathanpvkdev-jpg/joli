'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import { ChevronRight, ChevronLeft } from 'lucide-react';

interface ChannelLink {
  id: 'whatsapp' | 'telegram' | 'arattai';
  shortName: string;
  label: string;
  handle: string;
  url: string;
  bgClass: string;
  ringClass: string;
  dotColor: string;
}

const OFFICIAL_CHANNELS: ChannelLink[] = [
  {
    id: 'whatsapp',
    shortName: 'WhatsApp',
    label: 'WhatsApp Channel',
    handle: 'JoinGroupLinks.in',
    url: 'https://whatsapp.com/channel/0029Vb9Q2Fj7dmejQG8d8b3B',
    bgClass:
      'bg-gradient-to-br from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 shadow-emerald-600/35',
    ringClass: 'border-emerald-300/70',
    dotColor: 'bg-amber-300',
  },
  {
    id: 'telegram',
    shortName: 'Telegram',
    label: 'Telegram Channel',
    handle: '@joingrouplinks_in',
    url: 'https://t.me/joingrouplinks_in',
    bgClass:
      'bg-gradient-to-br from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 shadow-sky-600/35',
    ringClass: 'border-sky-300/70',
    dotColor: 'bg-amber-300',
  },
  {
    id: 'arattai',
    shortName: 'Arattai',
    label: 'Arattai Channel',
    handle: '@Joingrouplinks_in',
    url: 'https://aratt.ai/@Joingrouplinks_in',
    bgClass:
      'bg-gradient-to-br from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500 shadow-orange-600/35',
    ringClass: 'border-amber-200/70',
    dotColor: 'bg-white',
  },
];

function PlatformIcon({ id }: { id: ChannelLink['id'] }) {
  if (id === 'whatsapp') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 fill-current text-white">
        <path d="M12.04 2C6.51 2 2 6.46 2 11.95c0 1.94.57 3.83 1.64 5.45L2.5 22l4.76-1.24a10.05 10.05 0 0 0 4.78 1.2h.01c5.53 0 10.04-4.46 10.04-9.95C22.09 6.46 17.58 2 12.04 2Zm5.84 14.11c-.25.7-1.45 1.34-2.01 1.41-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.98-1.28-4.92-4.27-5.07-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.32-.13.63.17.31.78 1.28 1.67 2.08 1.15 1.02 2.12 1.34 2.42 1.49.3.15.48.13.66-.07.18-.2.76-.88.96-1.18.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.34.07.12.07.7-.18 1.4Z" />
      </svg>
    );
  }
  if (id === 'telegram') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 fill-current text-white -ml-0.5">
        <path d="M21.9 4.66a1.5 1.5 0 0 0-1.64-.26L2.94 11.46a1.3 1.3 0 0 0 .09 2.43l4.47 1.46 1.72 5.45a1 1 0 0 0 1.65.43l2.58-2.42 4.34 3.21a1.45 1.45 0 0 0 2.28-.86l2.42-15.49a1.5 1.5 0 0 0-.59-1.61ZM9.45 14.54l-.72 3.16-1.18-3.74 10.67-6.81-8.77 7.39Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 text-white" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
      <path d="M9.5 14.5 12 8.5l2.5 6" />
      <path d="M10.3 12.8h3.4" />
    </svg>
  );
}

export const FloatingWhatsAppPopup: React.FC = () => {
  const pathname = usePathname() || '/';
  const [collapsed, setCollapsed] = useState(false);

  if (
    pathname.startsWith('/admin') ||
    pathname.startsWith('/local-biz/admin') ||
    pathname.startsWith('/moderation') ||
    pathname.startsWith('/portal-access')
  ) {
    return null;
  }

  return (
    <aside
      aria-label="Official Social Channels - Join Now"
      className="fixed right-2 sm:right-4 bottom-[72px] md:bottom-5 z-[1100] flex flex-col items-end gap-2 select-none"
    >
      {collapsed ? (
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          aria-label="Show Join Now Social Channels"
          title="Join WhatsApp, Telegram & Arattai"
          className="flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-full bg-slate-900/95 text-white border-2 border-emerald-400/70 shadow-2xl text-xs sm:text-sm font-black cursor-pointer hover:bg-slate-800 transition-all"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400" />
          <span className="relative flex h-2.5 w-2.5 sm:h-3 sm:w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-90" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 sm:h-3 sm:w-3 bg-emerald-400" />
          </span>
          <span className="animate-pulse text-amber-300">Join Now</span>
        </button>
      ) : (
        <div className="flex flex-col items-center gap-2 sm:gap-2.5 md:gap-3 p-2 sm:p-2.5 md:p-3 rounded-2xl sm:rounded-3xl bg-white/92 dark:bg-slate-900/92 backdrop-blur-md border border-slate-200/90 dark:border-slate-700/80 shadow-2xl">
          {/* Top Blinking Join Now Tag + Collapse */}
          <div className="flex items-center gap-1 sm:gap-1.5">
            <span className="inline-flex items-center gap-1 sm:gap-1.5 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-amber-400 text-slate-950 font-black text-[10px] sm:text-xs tracking-tight shadow-md animate-pulse">
              <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-700 opacity-90" />
                <span className="relative inline-flex rounded-full h-2 w-2 sm:h-2.5 sm:w-2.5 bg-emerald-700" />
              </span>
              JOIN NOW
            </span>
            <button
              type="button"
              onClick={() => setCollapsed(true)}
              aria-label="Hide floating channels"
              title="Minimize"
              className="p-0.5 sm:p-1 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer transition-colors"
            >
              <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </div>

          {/* 3 Floating Channel Icons (Double Size on Desktop, Responsive on Mobile) */}
          {OFFICIAL_CHANNELS.map((ch) => (
            <div key={ch.id} className="relative group flex items-center">
              {/* Hover / Focus Left Tooltip Bubble (viewport-safe max width on small mobile) */}
              <div
                role="tooltip"
                className="pointer-events-none opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 transition-all duration-150 absolute right-full mr-3 sm:mr-4 max-w-[calc(100vw-6.5rem)] sm:max-w-none rounded-2xl bg-slate-900/95 text-white px-3 py-2 sm:px-4 sm:py-2.5 shadow-2xl border border-slate-700 flex items-center gap-2.5 sm:gap-3"
              >
                <div className="flex flex-col leading-tight text-right min-w-0">
                  <span className="text-xs sm:text-sm font-black text-white truncate">{ch.label}</span>
                  <span className="text-[11px] sm:text-xs text-slate-300 truncate">{ch.handle}</span>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 font-black text-[11px] sm:text-xs whitespace-nowrap shrink-0 animate-pulse">
                  Join Now
                </span>
                <span
                  aria-hidden="true"
                  className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-3 h-3 rotate-45 bg-slate-900/95 border-r border-t border-slate-700"
                />
              </div>

              {/* Icon Action Button */}
              <a
                href={ch.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${ch.label} (${ch.handle}) - Join Now`}
                title={`${ch.label} - Join Now`}
                className={`relative w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-2xl md:rounded-3xl flex flex-col items-center justify-center gap-0.5 md:gap-1 border-2 shadow-xl transition-transform hover:scale-105 active:scale-95 ${ch.bgClass} ${ch.ringClass}`}
              >
                <PlatformIcon id={ch.id} />
                <span className="text-[9px] sm:text-[10px] md:text-xs font-black leading-none text-white/95 tracking-tight whitespace-nowrap">
                  {ch.shortName}
                </span>

                {/* Blinking Live Join Dot */}
                <span className="absolute -top-1.5 -right-1.5 flex h-3.5 w-3.5 md:h-4 md:w-4">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${ch.dotColor} opacity-90`} />
                  <span className={`relative inline-flex rounded-full h-3.5 w-3.5 md:h-4 md:w-4 ${ch.dotColor} ring-2 ring-white dark:ring-slate-900`} />
                </span>
              </a>
            </div>
          ))}
        </div>
      )}
    </aside>
  );
};
