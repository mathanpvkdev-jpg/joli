'use client';

import React, { useEffect } from 'react';
import { AD_SLOTS, ADSENSE_CLIENT_ID, isRealAdSlotId } from '@/lib/ad-config';

interface AdSenseUnitProps {
  slotKey: keyof typeof AD_SLOTS;
  className?: string;
}

export const AdSenseUnit: React.FC<AdSenseUnitProps> = ({ slotKey, className = '' }) => {
  const slot = AD_SLOTS[slotKey] || AD_SLOTS.betweenSections;
  const isRealSlot = isRealAdSlotId(slot.slotId);

  useEffect(() => {
    if (!isRealSlot) return;
    try {
      if (typeof window !== 'undefined') {
        ((window as unknown as { adsbygoogle: unknown[] }).adsbygoogle =
          (window as unknown as { adsbygoogle: unknown[] }).adsbygoogle || []).push({});
      }
    } catch {
      // Ignored for SSR or uninitialized ads script
    }
  }, [isRealSlot]);

  // Do not render dummy placeholder boxes or push invalid slot IDs so Google Auto Ads run cleanly
  if (!isRealSlot) {
    return null;
  }

  return (
    <div
      className={`ad-container-outer my-4 text-center ${
        slotKey === 'bottomStickyAnchor' ? AD_SLOTS.bottomStickyAnchor.className : ''
      } ${className}`}
    >
      <div className="flex items-center justify-center gap-1.5 mb-1 text-[10px] tracking-wider uppercase font-semibold text-slate-400 dark:text-slate-500">
        <span>ADVERTISEMENT</span>
      </div>

      <div className="relative overflow-hidden rounded-xl">
        <ins
          className="adsbygoogle block"
          style={{ display: 'block' }}
          data-ad-client={ADSENSE_CLIENT_ID}
          data-ad-slot={slot.slotId}
          data-ad-format={slot.format}
          data-full-width-responsive={slot.responsive ? 'true' : 'false'}
        />
      </div>
    </div>
  );
};
