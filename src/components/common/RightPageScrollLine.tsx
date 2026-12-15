'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import { ChevronUp, ChevronDown } from 'lucide-react';

/**
 * RightPageScrollLine:
 * Vertical interactive scroll progress bar on the right edge of the viewport.
 * On group detail pages (#join-section present), displays clear STEP 1 -> STEP 2
 * markers and maps dragging the scrollbar directly down to reach STEP 2 cleanly.
 */
export const RightPageScrollLine: React.FC = () => {
  const pathname = usePathname();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isScrollable, setIsScrollable] = useState(false);
  const [hasJoinSteps, setHasJoinSteps] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  const getTargetScrollRange = useCallback(() => {
    if (typeof window === 'undefined') {
      return { maxScroll: 0, hasSteps: false };
    }
    const doc = document.documentElement;
    const fullMaxScroll = Math.max(0, doc.scrollHeight - window.innerHeight);
    const step2El = document.getElementById('join-section');

    if (step2El) {
      const rect = step2El.getBoundingClientRect();
      const absTop = rect.top + (window.scrollY || doc.scrollTop || 0);
      const step2TargetY = Math.min(
        fullMaxScroll,
        Math.max(180, absTop - Math.round(window.innerHeight * 0.22))
      );
      return { maxScroll: step2TargetY, hasSteps: true };
    }

    return { maxScroll: fullMaxScroll, hasSteps: false };
  }, []);

  // Calculate current scroll progress (0% - 100% toward Step 2 or Page End)
  const updateScrollProgress = useCallback(() => {
    if (typeof window === 'undefined') return;
    const doc = document.documentElement;
    const scrollTop = window.scrollY || doc.scrollTop || 0;
    const fullMax = doc.scrollHeight - window.innerHeight;
    const { maxScroll, hasSteps } = getTargetScrollRange();

    setHasJoinSteps(hasSteps);

    if (fullMax > 120 && maxScroll > 0) {
      setIsScrollable(true);
      const progress = Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100));
      setScrollProgress(progress);
    } else {
      setIsScrollable(false);
    }
  }, [getTargetScrollRange]);

  useEffect(() => {
    updateScrollProgress();
    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    window.addEventListener('resize', updateScrollProgress, { passive: true });

    // Re-check after route navigation/DOM paint so #join-section is detected immediately
    const syncTimer = setTimeout(updateScrollProgress, 250);

    return () => {
      window.removeEventListener('scroll', updateScrollProgress);
      window.removeEventListener('resize', updateScrollProgress);
      clearTimeout(syncTimer);
    };
  }, [updateScrollProgress, pathname]);

  const scrollToRatio = useCallback(
    (ratio: number, smooth: boolean = false) => {
      if (typeof window === 'undefined') return;
      const { maxScroll } = getTargetScrollRange();
      const clampedRatio = Math.min(1, Math.max(0, ratio));
      const targetY = clampedRatio * maxScroll;

      if (smooth) {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      } else {
        window.scrollTo({ top: targetY });
      }
    },
    [getTargetScrollRange]
  );

  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const clickY = e.clientY - rect.top;
    const ratio = clickY / rect.height;
    scrollToRatio(ratio, true);
  };

  const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    e.stopPropagation();
    setIsDragging(true);

    const onMove = (clientY: number) => {
      if (!trackRef.current) return;
      const rect = trackRef.current.getBoundingClientRect();
      const currentY = clientY - rect.top;
      const ratio = currentY / rect.height;
      scrollToRatio(ratio, false);
    };

    const handleMouseMove = (moveEvent: MouseEvent) => {
      moveEvent.preventDefault();
      onMove(moveEvent.clientY);
    };

    const handleTouchMove = (touchEvent: TouchEvent) => {
      if (touchEvent.touches.length > 0) {
        onMove(touchEvent.touches[0].clientY);
      }
    };

    const handleDragEnd = () => {
      setIsDragging(false);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleDragEnd);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleDragEnd);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: false });
    window.addEventListener('mouseup', handleDragEnd);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleDragEnd);
  };

  const scrollToStep1 = () => {
    if (typeof window === 'undefined') return;
    const step1El = document.getElementById('step-1-banner');
    if (step1El) {
      step1El.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const scrollToStep2 = () => {
    if (typeof window === 'undefined') return;
    const step2El = document.getElementById('join-section');
    if (step2El) {
      step2El.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
    }
  };

  if (!isScrollable) return null;

  const reachedStep2 = scrollProgress >= 92;

  return (
    <aside
      aria-label={hasJoinSteps ? 'Step 1 to Step 2 scroll progress bar' : 'Page scroll progress bar'}
      className={`fixed right-2 sm:right-4 z-40 flex flex-col items-center justify-between pointer-events-none select-none transition-all duration-200 ${
        hasJoinSteps ? 'top-20 bottom-[316px] sm:bottom-[348px] md:bottom-[356px]' : 'top-24 bottom-[316px] sm:bottom-[348px] md:bottom-[356px]'
      }`}
    >
      {/* Top Action: STEP 1 or TOP */}
      <button
        type="button"
        onClick={scrollToStep1}
        title={hasJoinSteps ? 'Go to STEP 1' : 'Scroll to top'}
        aria-label={hasJoinSteps ? 'Go to Step 1' : 'Scroll to top'}
        className={`pointer-events-auto cursor-pointer flex items-center gap-1 rounded-xl font-black shadow-lg border transition-all hover:scale-105 mb-2 ${
          hasJoinSteps
            ? `px-2.5 py-1.5 text-xs sm:text-sm ${
                !reachedStep2
                  ? 'bg-emerald-600 text-white border-emerald-400 shadow-emerald-600/30'
                  : 'bg-white/95 dark:bg-slate-900/95 text-slate-800 dark:text-slate-100 border-slate-300 dark:border-slate-700'
              }`
            : 'w-7 h-7 justify-center bg-white/95 dark:bg-slate-900/95 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
        }`}
      >
        <ChevronUp className="w-3.5 h-3.5 shrink-0" />
        {hasJoinSteps && <span>STEP 1</span>}
      </button>

      {/* Main Draggable Vertical Scroll Track */}
      <div
        ref={trackRef}
        onClick={handleTrackClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`relative flex-1 rounded-full backdrop-blur-md cursor-pointer pointer-events-auto transition-all group shadow-inner my-1 ${
          hasJoinSteps
            ? 'w-3 sm:w-3.5 bg-slate-300/80 dark:bg-slate-700/85 hover:bg-slate-300 dark:hover:bg-slate-600'
            : 'w-1.5 sm:w-2 bg-slate-300/50 dark:bg-slate-700/60 hover:bg-slate-300/80 dark:hover:bg-slate-700'
        }`}
        title={hasJoinSteps ? 'Drag scroll bar down to reach STEP 2' : 'Click or drag to scroll page'}
      >
        {/* Filled Progress Line */}
        <div
          className="absolute top-0 left-0 right-0 rounded-full bg-gradient-to-b from-emerald-500 via-teal-500 to-amber-400 shadow-[0_0_12px_rgba(16,185,129,0.55)] transition-all duration-75"
          style={{ height: `${scrollProgress}%` }}
        />

        {/* Drag Handle Thumb */}
        <div
          onMouseDown={handleDragStart}
          onTouchStart={handleDragStart}
          className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white dark:bg-slate-950 border-2 border-emerald-600 dark:border-emerald-400 shadow-lg flex items-center justify-center transition-transform cursor-grab active:cursor-grabbing hover:scale-115 z-10 ${
            hasJoinSteps ? 'w-6 h-6 sm:w-7 sm:h-7' : 'w-4 h-4 sm:w-5 sm:h-5'
          } ${isDragging ? 'scale-125 ring-4 ring-emerald-500/35' : ''}`}
          style={{ top: `${scrollProgress}%` }}
        >
          <div className="w-2 h-2 rounded-full bg-gradient-to-r from-emerald-500 to-amber-500 animate-pulse" />

          {/* Floating Drag / Percentage Hint */}
          {(hasJoinSteps || isDragging || isHovered) && (
            <span
              className={`hidden sm:inline-flex items-center gap-1 absolute right-8 px-2.5 py-1 rounded-lg text-xs font-black whitespace-nowrap shadow-md border ${
                reachedStep2 && hasJoinSteps
                  ? 'bg-emerald-600 text-white border-emerald-400'
                  : 'bg-slate-900/95 text-white border-slate-700'
              }`}
            >
              {hasJoinSteps
                ? reachedStep2
                  ? 'Ready! Join Here ↓'
                  : `Move ↓ ${Math.round(scrollProgress)}%`
                : `${Math.round(scrollProgress)}%`}
            </span>
          )}
        </div>
      </div>

      {/* Bottom Action: STEP 2 (+ Join Here) or END */}
      <button
        type="button"
        onClick={scrollToStep2}
        title={hasJoinSteps ? 'Jump to STEP 2 Join Link' : 'Scroll to bottom'}
        aria-label={hasJoinSteps ? 'Go to Step 2 - Join Here' : 'Scroll to bottom'}
        className={`pointer-events-auto cursor-pointer flex flex-col items-center justify-center rounded-xl font-black shadow-lg border transition-all hover:scale-105 mt-2 ${
          hasJoinSteps
            ? `px-3 py-1.5 leading-tight ${
                reachedStep2
                  ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-amber-400/40 animate-pulse'
                  : 'bg-slate-900 text-amber-300 border-amber-400/60 hover:bg-slate-800'
              }`
            : 'w-7 h-7 bg-white/95 dark:bg-slate-900/95 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
        }`}
      >
        {hasJoinSteps ? (
          <>
            <span className="flex items-center gap-1 text-xs sm:text-sm font-black">
              <span>{reachedStep2 ? 'STEP 2 ✓' : 'STEP 2'}</span>
              <ChevronDown className="w-3.5 h-3.5 shrink-0" />
            </span>
            <span className="text-[11px] sm:text-xs font-extrabold tracking-tight">
              Join Here
            </span>
          </>
        ) : (
          <ChevronDown className="w-3.5 h-3.5 shrink-0" />
        )}
      </button>
    </aside>
  );
};

export default RightPageScrollLine;
