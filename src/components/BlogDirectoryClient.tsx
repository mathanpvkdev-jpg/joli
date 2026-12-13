'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { BlogPost } from '@/lib/types';
import { Clock, ChevronRight, Search, MapPin, Sparkles } from 'lucide-react';

export type BlogSummary = Pick<
  BlogPost,
  | 'id'
  | 'title'
  | 'slug'
  | 'canonicalPath'
  | 'excerpt'
  | 'category'
  | 'cluster'
  | 'readTime'
  | 'imageUrl'
  | 'imageAlt'
  | 'primaryKeyword'
  | 'tags'
>;

interface BlogDirectoryClientProps {
  posts: BlogSummary[];
}

const CLUSTER_TABS = [
  'All',
  'Batch 1: WhatsApp Pillar Guides',
  'Master Plan Batch 1 (Cat A: Main Hub)',
  'A. General WhatsApp Groups',
  'B. Education & Students',
  'C. Jobs & Careers',
  'D. Business & Finance',
  'E. Regional & Languages',
  'F. Entertainment & Gaming',
  'G. Technology & Software',
  'H. Lifestyle & Communities',
  'I. WhatsApp Guides',
  'J. GEO & AI-Search Content',
  'Business & Other Guides',
];

const TAMIL_NADU_CITIES = [
  { name: 'Chennai', slug: 'chennai' },
  { name: 'Coimbatore', slug: 'coimbatore' },
  { name: 'Madurai', slug: 'madurai' },
  { name: 'Tiruppur', slug: 'tiruppur' },
  { name: 'Salem', slug: 'salem' },
  { name: 'Trichy', slug: 'trichy' },
  { name: 'Erode', slug: 'erode' },
  { name: 'Hosur', slug: 'hosur' },
  { name: 'Vellore', slug: 'vellore' },
  { name: 'Chengalpattu', slug: 'chengalpattu' },
];

export const BlogDirectoryClient: React.FC<BlogDirectoryClientProps> = ({ posts }) => {
  const [activeCluster, setActiveCluster] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredPosts = useMemo(() => {
    return posts.filter((p) => {
      if (activeCluster === 'Business & Other Guides') {
        if (p.cluster) return false;
      } else if (activeCluster !== 'All') {
        if (p.cluster !== activeCluster) return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const corpus = `${p.title} ${p.excerpt} ${p.primaryKeyword || ''} ${p.category} ${p.tags.join(' ')}`.toLowerCase();
        if (!corpus.includes(q)) return false;
      }
      return true;
    });
  }, [posts, activeCluster, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Tamil Nadu 10-City Local SEO Hub Strip */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-600/10 via-teal-600/10 to-blue-600/10 border border-emerald-500/20 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            <MapPin className="w-4 h-4" />
            <span>Tamil Nadu Local SEO Directory (10 Cities)</span>
          </div>
          <Link
            href="/india/tamil-nadu"
            className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
          >
            Open Tamil Nadu Hub →
          </Link>
        </div>
        <div className="flex flex-wrap gap-2">
          {TAMIL_NADU_CITIES.map((city) => (
            <Link
              key={city.slug}
              href={`/india/tamil-nadu/${city.slug}`}
              className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-emerald-500 text-xs font-bold text-slate-800 dark:text-slate-200 transition-colors"
            >
              📍 {city.name} Groups
            </Link>
          ))}
        </div>
      </div>

      {/* Cluster Filter Bar + Search */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-200">
            <Sparkles className="w-4 h-4 text-emerald-500" />
            <span>Showing {filteredPosts.length} of {posts.length} SEO &amp; GEO Guides</span>
          </div>
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search keyword (e.g. TNPSC, Tamil, Jobs, AI)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CLUSTER_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveCluster(tab)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeCluster === tab
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredPosts.map((post) => (
          <Link
            key={post.id}
            href={post.canonicalPath || `/blog/${post.slug}`}
            className="group p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 transition-all flex flex-col justify-between shadow-sm"
          >
            {post.imageUrl && (
              <div className="relative w-full aspect-video rounded-xl overflow-hidden mb-4 border border-slate-100 dark:border-slate-800 bg-slate-100 dark:bg-slate-800">
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            )}

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                <span className="px-2.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 truncate max-w-[230px]">
                  {post.cluster || post.category}
                </span>
                <span className="text-slate-400 font-normal flex items-center gap-1 shrink-0">
                  <Clock className="w-3.5 h-3.5" />
                  {post.readTime}
                </span>
              </div>

              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                {post.title}
              </h2>

              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                {post.excerpt}
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-emerald-600 dark:text-emerald-400">
              <span>Read GEO Guide &amp; Active Groups</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
