'use client';

import React from 'react';
import { ShieldAlert, Lock, EyeOff, AlertTriangle, Info } from 'lucide-react';

interface SafetyWarningBannerProps {
  compact?: boolean;
}

export const SafetyWarningBanner: React.FC<SafetyWarningBannerProps> = ({ compact = false }) => {
  if (compact) {
    return (
      <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-amber-50 dark:bg-amber-950 border border-amber-300 dark:border-amber-500/40 text-xs">
        <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
        <span className="text-amber-900 dark:text-amber-200 font-semibold">
          <strong>⚠️ Safety:</strong> Never share passwords, OTPs, or banking details inside public groups.
        </span>
      </div>
    );
  }

  return (
    <div className="relative rounded-2xl overflow-hidden border-2 border-amber-500/70 bg-slate-950 shadow-lg p-4 sm:p-5">
      {/* Left accent */}
      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-amber-400 to-amber-500" />

      <div className="pl-3 space-y-2.5">
        {/* Title row */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-400/40 flex items-center justify-center shrink-0">
            <ShieldAlert className="w-4 h-4 text-amber-300" />
          </div>
          <h4 className="text-xs sm:text-sm font-black text-amber-300 uppercase tracking-wider">
            ⚠️ Official Safety, Anti-Scam &amp; Privacy Warning Notice
          </h4>
        </div>

        {/* Body */}
        <p className="text-xs sm:text-sm text-slate-100 leading-relaxed font-medium">
          <strong className="text-white font-extrabold">JoinGroupLinks.in &amp; Nammabus Safety Protocol:</strong> This is a public directory. We{' '}
          <strong className="text-amber-300 font-black">never</strong> send direct messages asking for payments, OTPs, passwords,
          or personal identity documents. Always verify group admins before sharing any information inside third-party
          WhatsApp, Telegram, Instagram, or Arattai groups.
        </p>

        {/* Pill badges */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-950 border border-emerald-500/60 text-xs font-bold text-emerald-300">
            <Lock className="w-3.5 h-3.5" />
            Never Share OTPs
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-sky-950 border border-sky-500/60 text-xs font-bold text-sky-300">
            <EyeOff className="w-3.5 h-3.5" />
            Keep Banking Details Private
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-950 border border-amber-500/60 text-xs font-bold text-amber-300">
            <Info className="w-3.5 h-3.5" />
            Report Suspicious Groups
          </span>
        </div>
      </div>
    </div>
  );
};
