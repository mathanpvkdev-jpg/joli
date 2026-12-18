'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { INDIA_28_STATES_8_UTS_DIRECTORY } from '@/lib/india-state-channels';
import { ExternalLink, MapPin, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';

export const IndiaStatesChannelsBanner: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'states' | 'uts'>('all');
  const [expanded, setExpanded] = useState(true);

  const visibleEntries = INDIA_28_STATES_8_UTS_DIRECTORY.filter((item) => {
    if (activeTab === 'states') return item.kind === 'state';
    if (activeTab === 'uts') return item.kind === 'ut';
    return true;
  });

  return (
    <div className="rounded-3xl bg-gradient-to-br from-emerald-950 via-slate-900 to-amber-950/80 border-2 border-amber-400/70 p-4 sm:p-6 shadow-xl text-white space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 font-black text-[10px] uppercase tracking-wider animate-pulse">
              <Sparkles className="w-3 h-3" />
              TOP PRIORITY
            </span>
            <span className="text-[11px] font-bold text-emerald-300">
              Official State &amp; UT WhatsApp Channels
            </span>
          </div>
          <h2 className="text-lg sm:text-2xl font-black tracking-tight text-white">
            🇮🇳 INDIA – 28 STATES &amp; 8 UNION TERRITORIES
          </h2>
          <p className="text-xs text-slate-300">
            Join your State&apos;s WhatsApp Channel and stay connected across all Indian regions. JAI HIND!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {(
            [
              { id: 'all', label: 'All (36)' },
              { id: 'states', label: '28 States' },
              { id: 'uts', label: '8 UTs' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id);
                setExpanded(true);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-amber-400 text-slate-950 shadow-md'
                  : 'bg-slate-800/90 text-slate-300 hover:bg-slate-700 border border-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold cursor-pointer"
          >
            <span>{expanded ? 'Hide List' : 'Show List'}</span>
            {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 max-h-[420px] overflow-y-auto pr-1">
          {visibleEntries.map((entry) => (
            <div
              key={`${entry.kind}-${entry.order}`}
              className="rounded-2xl bg-slate-900/90 border border-slate-700/80 hover:border-emerald-400/70 p-3 flex flex-col justify-between gap-2 transition-colors"
            >
              <div className="space-y-0.5">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-400">
                    {entry.kind === 'state' ? `State #${entry.order}` : `UT #${entry.order - 28}`}
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-[10px] text-slate-400 truncate">
                    <MapPin className="w-2.5 h-2.5 text-emerald-400 shrink-0" />
                    <span className="truncate">{entry.capital}</span>
                  </span>
                </div>
                <h3 className="text-xs font-extrabold text-white leading-snug">
                  {entry.regionName}
                </h3>
              </div>

              {entry.channels.length > 0 ? (
                <div className="flex flex-col gap-1.5 pt-1">
                  {entry.channels.map((ch, idx) => (
                    <div key={ch.slug} className="flex items-center gap-1.5">
                      <a
                        href={ch.inviteUrl}
                        target="_blank"
                        rel="ugc nofollow noopener noreferrer"
                        className="flex-1 py-1.5 px-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-black text-[11px] flex items-center justify-center gap-1 transition-colors"
                      >
                        <span>{entry.channels.length > 1 ? `Join Channel ${idx + 1}` : 'Join Channel'}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                      <Link
                        href={`/group/${ch.slug}`}
                        className="py-1.5 px-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-[10px] border border-slate-700"
                        title={`Details for ${ch.label}`}
                      >
                        Info
                      </Link>
                    </div>
                  ))}
                </div>
              ) : (
                <span className="inline-flex items-center justify-center py-1.5 px-2 rounded-lg bg-slate-800/70 text-slate-400 text-[10px] font-semibold border border-slate-700/60">
                  Channel Link Coming Soon
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
