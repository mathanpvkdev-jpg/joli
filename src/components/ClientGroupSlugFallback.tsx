'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { GroupDetailView } from '@/components/GroupDetailView';
import { GroupStore } from '@/lib/groups/store';
import { INITIAL_GROUPS } from '@/lib/data';
import { Group } from '@/lib/types';

interface ClientGroupSlugFallbackProps {
  slug: string;
}

export function ClientGroupSlugFallback({ slug }: ClientGroupSlugFallbackProps) {
  const [group, setGroup] = useState<Group | null>(() => {
    const syncList = GroupStore.getGroupsSync();
    return syncList.find((g) => g.slug === slug) || null;
  });
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    let active = true;
    GroupStore.getGroupBySlug(slug)
      .then((found) => {
        if (active && found) setGroup(found);
      })
      .finally(() => {
        if (active) setChecked(true);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  if (group) {
    const related = INITIAL_GROUPS.filter(
      (g) => g.id !== group.id && (g.category === group.category || g.city === group.city)
    ).slice(0, 3);
    return <GroupDetailView group={group} relatedGroups={related} />;
  }

  if (!checked) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col justify-between">
        <Header />
        <main className="max-w-3xl mx-auto px-4 py-20 w-full text-center space-y-4">
          <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-sm font-bold text-slate-600 dark:text-slate-300">
            Loading verified group details...
          </p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col justify-between">
      <Header />
      <main className="max-w-xl mx-auto px-4 py-20 w-full text-center space-y-5">
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
          Group Not Found
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          This community link may have been removed or was saved only on another browser session.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/groups"
            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold"
          >
            Browse All Groups
          </Link>
          <Link
            href="/submit-group"
            className="px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-800 text-white text-sm font-bold"
          >
            + Submit Group Free
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
