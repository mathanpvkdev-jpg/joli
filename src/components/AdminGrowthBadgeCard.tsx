'use client';

import React, { useEffect, useState } from 'react';
import { Award, Check, Copy, Share2, TrendingUp } from 'lucide-react';

interface AdminGrowthBadgeCardProps {
  groupName: string;
  groupSlug: string;
  platform: string;
  compact?: boolean;
}

export const AdminGrowthBadgeCard: React.FC<AdminGrowthBadgeCardProps> = ({
  groupName,
  groupSlug,
  platform,
  compact = false,
}) => {
  const [copiedBadge, setCopiedBadge] = useState(false);
  const [bumped, setBumped] = useState(false);

  const shareUrl = `https://joingrouplinks.in/group/${groupSlug}?ref=admin-share`;
  const badgeText = `Verified ${platform.toUpperCase()} Community on JoinGroupLinks.in — Share & Join: ${shareUrl}`;
  const whatsappShareHref = `https://wa.me/?text=${encodeURIComponent(
    `Join "${groupName}" on ${platform.toUpperCase()} via JoinGroupLinks.in: ${shareUrl}`
  )}`;

  // Record organic referral bump when visitor arrives from an admin's ?ref=admin-share link
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    if (params.get('ref') !== 'admin-share') return;
    const key = `jgl_bumped_${groupSlug}`;
    if (sessionStorage.getItem(key)) return;

    sessionStorage.setItem(key, '1');
    fetch('/api/v1/groups/bump', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slug: groupSlug }),
    })
      .then(() => setBumped(true))
      .catch(() => {});
  }, [groupSlug]);

  const handleCopyBadge = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(badgeText);
      setCopiedBadge(true);
      setTimeout(() => setCopiedBadge(false), 2500);
    }
  };

  return (
    <div
      className={`rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-50/70 via-white to-teal-50/60 dark:from-emerald-950/30 dark:via-slate-900 dark:to-teal-950/20 ${
        compact ? 'p-4 space-y-3 text-left' : 'p-5 sm:p-6 space-y-4'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
            <Award className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Admin Growth Loop · Free Rank Boost
            </div>
            <h3 className="text-sm font-black text-slate-900 dark:text-white">
              Verified Community Badge &amp; Share-to-Bump
            </h3>
          </div>
        </div>
        {bumped && (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
            <TrendingUp className="w-3 h-3" /> Referral Bump Recorded
          </span>
        )}
      </div>

      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
        Paste this verified badge into your WhatsApp group description or Instagram bio. Member visits via your referral link help bump your community in directory sorting.
      </p>

      <div className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-[11px] font-mono text-slate-700 dark:text-slate-300 break-all">
        {badgeText}
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={handleCopyBadge}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 text-white text-xs font-bold transition-colors cursor-pointer"
        >
          {copiedBadge ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copiedBadge ? 'Badge Copied!' : 'Copy Description Badge'}</span>
        </button>

        <a
          href={whatsappShareHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold transition-colors shadow-sm"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>Share on WhatsApp to Boost Rank</span>
        </a>
      </div>
    </div>
  );
};
