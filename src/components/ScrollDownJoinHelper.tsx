'use client';

import React, { useState } from 'react';
import {
  ArrowDown,
  Sparkles,
  ExternalLink,
  Copy,
  Check,
  ShieldCheck,
  MessageSquare,
  Users,
} from 'lucide-react';
import { Group } from '@/lib/types';

interface ScrollDownJoinHelperProps {
  group: Group;
}

export const TopScrollDownBanner: React.FC<ScrollDownJoinHelperProps> = ({ group }) => {
  const handleScrollToBottom = () => {
    const el = document.getElementById('join-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div
      id="step-1-banner"
      className="rounded-3xl p-5 sm:p-7 bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white shadow-xl border-2 border-emerald-400/50 relative overflow-hidden animate-fade-in"
    >
      {/* Decorative background glow */}
      <div className="absolute -right-10 -bottom-10 w-44 h-44 bg-emerald-400/20 rounded-full blur-2xl pointer-events-none" />

      <div className="flex flex-col md:flex-row items-center justify-between gap-5 relative z-10">
        <div className="flex items-center gap-4 text-center md:text-left">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0 shadow-inner">
            <ArrowDown className="w-8 h-8 text-amber-300 animate-bounce" />
          </div>
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs sm:text-sm font-black uppercase tracking-wider bg-amber-400 text-slate-950 shadow-sm">
              <Sparkles className="w-4 h-4 fill-slate-950" />
              <span>STEP 1: INVITE LINK READY</span>
            </div>
            <h2 className="text-xl sm:text-3xl font-black text-white leading-tight tracking-tight">
              Scroll Down to Join {group.name}
            </h2>
            <p className="text-sm sm:text-base text-emerald-50 font-bold">
              Use the right-side scroll bar or tap below to reach STEP 2 👇
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleScrollToBottom}
          className="w-full md:w-auto px-7 py-4 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-base sm:text-lg shadow-xl shadow-amber-400/30 transition-all flex items-center justify-center gap-2.5 cursor-pointer hover:scale-105 shrink-0"
        >
          <span>GO TO STEP 2 TO JOIN</span>
          <ArrowDown className="w-5 h-5 text-slate-950 animate-bounce" />
        </button>
      </div>
    </div>
  );
};

export const BottomJoinSection: React.FC<ScrollDownJoinHelperProps> = ({ group }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof window !== 'undefined' && group.inviteUrl) {
      navigator.clipboard.writeText(group.inviteUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const platformName = group.platform.toUpperCase();

  return (
    <section
      id="join-section"
      className="p-7 sm:p-12 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 text-white border-2 border-emerald-400/60 shadow-2xl relative overflow-hidden scroll-mt-28 space-y-7"
    >
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3 relative z-10">
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm sm:text-base font-black uppercase tracking-wider bg-emerald-500/25 text-emerald-300 border border-emerald-400/40 shadow-sm">
          <ShieldCheck className="w-5 h-5 text-emerald-300" />
          <span>STEP 2: OFFICIAL VERIFIED JOIN LINK</span>
        </div>

        <div className="pt-2 space-y-2">
          <div className="flex justify-center">
            <span className="text-4xl animate-bounce">👇</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Ready to Join {group.name}?
          </h2>
          <p className="text-base sm:text-lg text-slate-200 font-semibold">
            Click the big button below to open {platformName} and join immediately.
          </p>
        </div>
      </div>

      {/* Main Join Button Card */}
      <div className="max-w-xl mx-auto bg-slate-800/85 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-slate-700/80 shadow-xl space-y-5 text-center relative z-10">
        <div className="flex items-center justify-between text-sm sm:text-base text-slate-200 pb-3 border-b border-slate-700/70">
          <span className="flex items-center gap-1.5 font-bold text-emerald-400">
            <ShieldCheck className="w-5 h-5" />
            <span>Anti-Scam Verified</span>
          </span>
          <span className="flex items-center gap-1.5 text-slate-200 font-bold">
            <Users className="w-4 h-4" />
            <span>
              {group.memberCount > 1
                ? `${group.memberCount.toLocaleString()} members`
                : 'Public Community'}
            </span>
          </span>
        </div>

        {/* The Action Button */}
        <div className="pt-1">
          <a
            href={group.inviteUrl}
            target="_blank"
            rel="ugc nofollow noopener noreferrer"
            className="w-full py-5 px-7 rounded-2xl text-lg sm:text-2xl font-black text-slate-950 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 shadow-2xl shadow-amber-500/35 transition-all flex items-center justify-center gap-3 cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
          >
            <MessageSquare className="w-6 h-6 fill-slate-950 shrink-0" />
            <span>JOIN {platformName} GROUP NOW</span>
            <ExternalLink className="w-6 h-6 shrink-0" />
          </a>
        </div>

        {/* Copy Invite Link Option */}
        <div className="flex items-center justify-center gap-2 pt-2">
          <button
            type="button"
            onClick={handleCopy}
            className="text-sm sm:text-base font-bold text-slate-200 hover:text-white flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-700/70 hover:bg-slate-700 transition-all cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-400">Link Copied to Clipboard!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-slate-300" />
                <span>Copy Invite Link</span>
              </>
            )}
          </button>
        </div>

        <p className="text-sm text-slate-300 font-semibold">
          🔒 100% Free · Verified Public Link · Safe &amp; Clean
        </p>
      </div>
    </section>
  );
};
