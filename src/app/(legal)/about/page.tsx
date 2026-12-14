import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { PaidPromotionCarousel } from '@/components/PaidPromotionCarousel';

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://joingrouplinks.in').replace(/\/+$/, '');

export const metadata = {
  title: 'About Us | GroupHub Directory',
  description: 'Learn about GroupHub, India\'s searchable social group directory for active WhatsApp and Telegram communities.',
  alternates: { canonical: `${siteUrl}/about` },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col justify-between">
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8 flex-grow space-y-6">
        {/* 2 Promotional Banners */}
        <PaidPromotionCarousel />

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-10 space-y-6 shadow-sm">
          <h1 className="text-3xl font-black text-slate-900 dark:text-white">About JoinGroupLinks.in &amp; Editorial Policy</h1>

          <div className="space-y-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            <p>
              <strong>JoinGroupLinks.in</strong> (powered by GroupHub &amp; Nammabus India) is an independent searchable directory designed to help users discover active, reviewed public social groups (WhatsApp, Telegram, Instagram, and Arattai) and trusted local businesses across India.
            </p>

            <h2 className="text-base font-bold text-slate-900 dark:text-white pt-2">Our Mission &amp; Editorial Standards</h2>
            <p>
              We solve the problem of broken invite links, doorway page spam, and unverified social groups. Our editorial guides are written independently for Indian readers with clear publication and update dates, verified sources, and zero fabricated group links.
            </p>

            <h2 className="text-base font-bold text-slate-900 dark:text-white pt-2">Zero Spam &amp; User Safety Policy</h2>
            <p>
              We maintain a zero-tolerance policy against scams, paid job-fee traps, or unauthorized user-generated spam. Domain checks and community reports help keep our public directory clean and trustworthy.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
