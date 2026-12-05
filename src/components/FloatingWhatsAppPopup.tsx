'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import { MessageCircle, ExternalLink, X, Sparkles } from 'lucide-react';

const JOINGROUPLINKS_WA_CHANNEL = 'https://whatsapp.com/channel/0029VbEenvfKLaHpWnRECE1k';
const NAMMABUS_WA_CHANNEL = 'https://whatsapp.com/channel/0029Vb9VBJy6GcGJwb4wc40G';

const BUSINESS_ROUTE_PREFIXES = [
  '/local-biz',
  '/businesses',
  '/b2b',
  '/categories',
  '/cities',
  '/local-bizz',
  '/local-business',
  '/bizconnect',
  '/bizzconnect',
  '/professionals',
  '/products',
  '/services',
  '/enquiry',
];

export const FloatingWhatsAppPopup: React.FC = () => {
  const pathname = usePathname() || '/';
  const [minimized, setMinimized] = useState(false);

  // Never show on locked admin portals
  if (pathname.startsWith('/admin') || pathname.startsWith('/local-biz/admin') || pathname.startsWith('/moderation')) {
    return null;
  }

  const isBusinessPage = BUSINESS_ROUTE_PREFIXES.some((prefix) => pathname.startsWith(prefix));

  const primaryChannel = isBusinessPage
    ? {
        name: 'Nammabus Official',
        subtitle: 'Verified Businesses, Deals & Alerts',
        url: NAMMABUS_WA_CHANNEL,
      }
    : {
        name: 'JoinGroupLinks.in Official',
        subtitle: 'Daily Active Group Invites & Job Alerts',
        url: JOINGROUPLINKS_WA_CHANNEL,
      };

  const secondaryChannel = isBusinessPage
    ? {
        name: 'JoinGroupLinks Channel',
        url: JOINGROUPLINKS_WA_CHANNEL,
      }
    : {
        name: 'Nammabus Business Channel',
        url: NAMMABUS_WA_CHANNEL,
      };

  return (
    <div className="fixed bottom-20 right-3 sm:right-5 md:bottom-6 z-[1100] flex flex-col items-end gap-2">
      {!minimized ? (
        <div className="w-[300px] sm:w-[325px] rounded-2xl bg-white dark:bg-slate-900 border-2 border-emerald-500/80 shadow-2xl shadow-emerald-600/25 overflow-hidden animate-fade-in">
          {/* Header Bar with Blinking Live Dot */}
          <div className="bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 px-3.5 py-2.5 flex items-center justify-between gap-2 text-white">
            <div className="flex items-center gap-2 min-w-0">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-300 opacity-90" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-400" />
              </span>
              <span className="text-xs font-black tracking-tight truncate">
                WhatsApp Channel Updates
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMinimized(true)}
              aria-label="Minimize WhatsApp Popup"
              className="p-1 rounded-lg hover:bg-white/20 text-white/90 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Popup Body */}
          <div className="p-3.5 space-y-2.5">
            <div className="flex items-start gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5 fill-emerald-500/20" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h4 className="text-xs font-black text-slate-900 dark:text-white truncate">
                    {primaryChannel.name}
                  </h4>
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-black bg-amber-400 text-slate-950 animate-pulse shrink-0">
                    JOIN
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                  {primaryChannel.subtitle}
                </p>
              </div>
            </div>

            {/* Blinking Primary Join WhatsApp CTA */}
            <a
              href={primaryChannel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-3.5 rounded-xl bg-gradient-to-r from-emerald-600 via-green-500 to-emerald-600 hover:from-emerald-500 hover:to-green-500 text-white font-black text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/30 transition-all animate-pulse hover:animate-none"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Join WhatsApp Channel</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            {/* Sister Channel Quick Link */}
            <a
              href={secondaryChannel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-1.5 px-3 rounded-lg bg-slate-100 dark:bg-slate-800/80 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 text-slate-700 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-300 text-[11px] font-bold flex items-center justify-between gap-2 transition-colors border border-slate-200/80 dark:border-slate-700"
            >
              <span className="inline-flex items-center gap-1 truncate">
                <Sparkles className="w-3 h-3 text-emerald-500 shrink-0" />
                <span className="truncate">{secondaryChannel.name}</span>
              </span>
              <ExternalLink className="w-3 h-3 shrink-0" />
            </a>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setMinimized(false)}
          className="group flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white font-black text-xs shadow-xl shadow-emerald-600/35 border border-emerald-400/50 cursor-pointer animate-pulse hover:animate-none"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-300 opacity-90" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-400" />
          </span>
          <MessageCircle className="w-4 h-4" />
          <span>Join WhatsApp</span>
        </button>
      )}
    </div>
  );
};
