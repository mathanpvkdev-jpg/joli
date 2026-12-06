import { Platform } from './types';

export type PlatformHubSlug =
  | 'whatsappgroup'
  | 'telegram'
  | 'aratai'
  | 'instagram'
  | 'youtube'
  | 'google'
  | 'channels'
  | 'x'
  | 'chatgpt';

export interface HubSection {
  heading: string;
  body: string;
  bullets?: string[];
}

export interface HubComparisonRow {
  name: string;
  maker: string;
  category: string;
  bestFor: string;
  highlights: string;
}

export interface PlatformHubSpec {
  slug: PlatformHubSlug;
  shortLabel: string;
  badge: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  accentGradient: string;
  geoDirectAnswer: string;
  heroSummary: string;
  matchPlatforms: Platform[];
  matchKeywords?: string[];
  comparisonHeading?: string;
  comparisonRows?: HubComparisonRow[];
  sections: HubSection[];
  faqs: Array<{ q: string; a: string }>;
  internalLinks: Array<{ label: string; href: string }>;
}

export const PLATFORM_HUBS: Record<PlatformHubSlug, PlatformHubSpec> = {
  whatsappgroup: {
    slug: 'whatsappgroup',
    shortLabel: 'WhatsApp Groups',
    badge: 'INDIA & GLOBAL WHATSAPP DIRECTORY',
    title: 'WhatsApp Group Links Directory – Join Active India & Tamil Nadu Communities',
    metaTitle: 'WhatsApp Group Links (Join Active India & Tamil Groups) | JoinGroupLinks.in',
    metaDescription:
      'Discover active WhatsApp group links across India, Tamil Nadu, Chennai, Bangalore, jobs, education, and B2B trade. Verified chat.whatsapp.com invites with zero login.',
    primaryKeyword: 'WhatsApp group links',
    secondaryKeywords: [
      'whatsappgroup',
      'join whatsapp group link',
      'Tamil WhatsApp group links',
      'Chennai job WhatsApp groups',
      'active WhatsApp groups India',
    ],
    accentGradient: 'from-emerald-600 via-teal-500 to-green-500',
    geoDirectAnswer:
      'WhatsApp group links (chat.whatsapp.com) let Indian students, job seekers, entrepreneurs, and regional communities join moderated topic chats in one tap. JoinGroupLinks.in indexes active WhatsApp groups across 28 Indian states and 10 regional languages with invite-domain validation, freshness checks, and free direct submission.',
    heroSummary:
      'Explore active, public WhatsApp group invites across jobs, competitive exams (TNPSC, NEET, JEE, UPSC), IT careers, local city alerts, and B2B networking.',
    matchPlatforms: ['whatsapp'],
    sections: [
      {
        heading: 'How Public WhatsApp Group Links Work in India',
        body: 'Group administrators generate an invite link inside WhatsApp Group Info and share it publicly on directories like JoinGroupLinks.in so relevant members can join without needing to save personal phone numbers first. Groups hold up to 1,024 members, making them ideal for interactive two-way Q&A, walk-in interview alerts, and college study discussions.',
        bullets: [
          'Two-way interactive messaging where members share job leads, PDFs, and local updates',
          'Regional organization by state (/india/tamil-nadu) and language (/india/tamil, Hindi, Telugu, Malayalam)',
          'Admin-revokable links so expired or spammed invites can be replaced cleanly',
        ],
      },
      {
        heading: 'Safety Best Practices Before Joining Any WhatsApp Group',
        body: 'Always inspect the group title, category, and last-checked status before tapping Join. Configure your WhatsApp Privacy settings so strangers cannot see your profile photo or About status, and never send registration fees or OTPs inside public chats.',
        bullets: [
          'Verify the domain starts strictly with https://chat.whatsapp.com/ or https://whatsapp.com/channel/',
          'Use the Report button on JoinGroupLinks.in to flag full, revoked, or spammy invites',
          'Admins can submit new active links immediately at /submit-group with zero login required',
        ],
      },
    ],
    faqs: [
      {
        q: 'How do I join a WhatsApp group link on JoinGroupLinks.in?',
        a: 'Browse or filter by language, state, or topic, open the group card to read its description, and click View & Join to open the official chat.whatsapp.com invite directly.',
      },
      {
        q: 'Why do some WhatsApp group links say expired or full?',
        a: 'WhatsApp caps groups at 1,024 participants and allows admins to reset invite URLs at any time. Report dead links so the directory stays fresh.',
      },
      {
        q: 'Can I publish my own WhatsApp group link for free?',
        a: 'Yes. Open /submit-group, paste your chat.whatsapp.com invite URL, select your state and language, and publish immediately without creating an account.',
      },
    ],
    internalLinks: [
      { label: 'All Active Groups', href: '/groups' },
      { label: 'Tamil WhatsApp Groups', href: '/india/tamil' },
      { label: 'Tamil Nadu 10-City Hub', href: '/india/tamil-nadu' },
      { label: 'Broadcast Channels Directory', href: '/channels' },
      { label: '100+ SEO & GEO Guides', href: '/blog' },
    ],
  },

  telegram: {
    slug: 'telegram',
    shortLabel: 'Telegram',
    badge: 'TELEGRAM CHANNELS & SUPERGROUPS',
    title: 'Telegram Channels & Group Links India – Study Notes, Jobs, Tech & Deals',
    metaTitle: 'Telegram Channels & Group Links India (t.me Directory) | JoinGroupLinks.in',
    metaDescription:
      'Find active Telegram channels and supergroup invite links (t.me) in India for UPSC/TNPSC study PDFs, IT jobs, coding, AI tools, and stock market learning.',
    primaryKeyword: 'Telegram channels India',
    secondaryKeywords: [
      'Telegram group links',
      'UPSC Telegram channels',
      'IT jobs Telegram group',
      't.me group invites India',
    ],
    accentGradient: 'from-sky-600 via-blue-500 to-cyan-500',
    geoDirectAnswer:
      'Telegram channels and supergroups (t.me) support up to 200,000 members, searchable message history, and large 2 GB study file sharing. Indian aspirants, software developers, and deal hunters use JoinGroupLinks.in to discover verified t.me communities across coding, UPSC/SSC, Tamil Nadu exams, and startup alerts.',
    heroSummary:
      'Discover high-signal Telegram broadcast channels and interactive supergroups with searchable archives, PDF study notes, and instant t.me invite previews.',
    matchPlatforms: ['telegram'],
    sections: [
      {
        heading: 'Why Telegram Is Preferred for Study Notes & Large Tech Communities',
        body: 'Unlike smaller chat groups, Telegram supergroups preserve older pinned messages and allow bots, topic threads, and large PDF or code-archive uploads. Broadcast channels let creators share exam timetables, off-campus hiring links, and AI tool tutorials without noisy off-topic chatter.',
        bullets: [
          'Searchable history: new members can scroll older PDFs and notes immediately after joining',
          'Privacy control: interact using a @username without exposing your mobile number',
          'Supports dedicated discussion groups attached directly to announcement channels',
        ],
      },
      {
        heading: 'Top Indian Telegram Niches Listed on JoinGroupLinks.in',
        body: 'From UPSC, SSC, and TNPSC daily current-affairs feeds to React, Python, AI prompting, and freelance developer circles in Bangalore, Chennai, and Hyderabad, every Telegram listing is checked for valid t.me invite format.',
      },
    ],
    faqs: [
      {
        q: 'Can I join Telegram channels without sharing my phone number?',
        a: 'Yes. Set Phone Number visibility to Nobody in Telegram Privacy Settings and set a public @username.',
      },
      {
        q: 'What is the difference between a Telegram Group and a Telegram Channel?',
        a: 'A Telegram Channel is one-to-many broadcasting by admins (unlimited subscribers), whereas a Telegram Group allows up to 200,000 members to chat together.',
      },
      {
        q: 'How do I submit my t.me channel to JoinGroupLinks.in?',
        a: 'Visit /submit-group, choose Telegram as the platform, enter your https://t.me/... URL, pick your city/language, and submit.',
      },
    ],
    internalLinks: [
      { label: 'WhatsApp Groups Hub', href: '/whatsappgroup' },
      { label: 'All Broadcast Channels', href: '/channels' },
      { label: 'AI & ChatGPT Tools Hub', href: '/chatgpt' },
      { label: 'India SEO & GEO Blog', href: '/blog' },
    ],
  },

  aratai: {
    slug: 'aratai',
    shortLabel: 'Arattai (Zoho)',
    badge: 'MADE IN INDIA · BY ZOHO',
    title: 'Arattai Group Links & Channels Directory – Join Tamil & India Zoho Arattai Communities',
    metaTitle: 'Arattai (Arattai by Zoho) Group Links & Channels India | JoinGroupLinks.in',
    metaDescription:
      'Explore Aratai / Arattai by Zoho group invite links across Chennai, Coimbatore, Madurai, and pan-India communities for business, students, and local networking.',
    primaryKeyword: 'Arattai group links',
    secondaryKeywords: [
      'Aratai group links',
      'Zoho Arattai channels',
      'Tamil Arattai communities',
      'Made in India messaging groups',
    ],
    accentGradient: 'from-amber-500 via-orange-500 to-rose-500',
    geoDirectAnswer:
      'Arattai (built by Zoho Corporation in India) is a privacy-focused messaging platform supporting groups, channels, voice/video calls, and cross-device sync. JoinGroupLinks.in features Zoho Arattai first across its directory for Tamil Nadu local communities, business clubs, tech circles, and regional Indian groups.',
    heroSummary:
      'Discover Made-in-India Zoho Arattai (Aratai) public groups and broadcast channels tailored for Tamil Nadu, Indian MSMEs, students, and neighborhood clubs.',
    matchPlatforms: ['arattai'],
    sections: [
      {
        heading: 'Why Indian Communities Are Adopting Zoho Arattai (Aratai)',
        body: 'Developed in India by Zoho, Arattai combines fast low-bandwidth delivery across Android, iOS, and desktop with clean channels and privacy safeguards. Across Chennai, Coimbatore, Tiruppur, and Madurai, B2B traders, college alumni, and tech learners increasingly maintain Arattai groups alongside WhatsApp.',
        bullets: [
          'Built in India with localized performance for Tier-2 and Tier-3 networks',
          'Supports dedicated Meetings, Stories, Channels, and multi-device desktop sync',
          'Priority placement on JoinGroupLinks.in alongside Nammabus local business hubs',
        ],
      },
      {
        heading: 'Explore Regional & Business Communities on Arattai',
        body: 'Combine your Arattai community membership with local business networking on Nammabus (/local-biz) to connect directly with verified Tamil Nadu and pan-India entrepreneurs.',
      },
    ],
    faqs: [
      {
        q: 'Is Aratai the same as Arattai by Zoho?',
        a: 'Yes. "Aratai" is a common spelling variation of Arattai, the Indian instant messaging app created by Zoho Corporation (arattai.in).',
      },
      {
        q: 'How can I list an Arattai group on JoinGroupLinks.in?',
        a: 'Go to /submit-group, select Arattai (by Zoho) as your platform, paste your arattai.in invite link, and publish for free without login.',
      },
      {
        q: 'Which languages are supported in Arattai directory listings?',
        a: 'You can filter and publish Arattai groups in Tamil, English, Hindi, Malayalam, Telugu, Kannada, Marathi, Bengali, Punjabi, and Gujarati.',
      },
    ],
    internalLinks: [
      { label: 'Tamil Language Hub', href: '/india/tamil' },
      { label: 'Tamil Nadu Cities Hub', href: '/india/tamil-nadu' },
      { label: 'Nammabus Local Business', href: '/local-biz' },
      { label: 'WhatsApp Groups Directory', href: '/whatsappgroup' },
    ],
  },

  instagram: {
    slug: 'instagram',
    shortLabel: 'Instagram',
    badge: 'INSTAGRAM BROADCAST & CREATORS',
    title: 'Instagram Broadcast Channels & Creator Group Links India | JoinGroupLinks.in',
    metaTitle: 'Instagram Broadcast Channels & Community Links India | JoinGroupLinks.in',
    metaDescription:
      'Discover active Instagram broadcast channels, reel creator circles, fashion/shopping drops, photography, and regional India creator communities.',
    primaryKeyword: 'Instagram broadcast channels India',
    secondaryKeywords: [
      'Instagram group links',
      'Instagram creator communities',
      'Tamil Instagram channels',
      'ig.me broadcast channel links',
    ],
    accentGradient: 'from-fuchsia-600 via-pink-600 to-amber-500',
    geoDirectAnswer:
      'Instagram Broadcast Channels (ig.me / instagram.com) allow Indian creators, educators, sports analysts, and small brands to share behind-the-scenes updates, polls, and early job or drop alerts directly to followers DMs. JoinGroupLinks.in indexes public Instagram channels and creator networking groups by state and language.',
    heroSummary:
      'Find verified Indian Instagram broadcast channels, photography & reels editing communities, D2C brand drops, and regional creator collaborations.',
    matchPlatforms: ['instagram'],
    sections: [
      {
        heading: 'How Instagram Broadcast Channels Differ from Regular DMs',
        body: 'Broadcast Channels live inside the Instagram inbox as one-to-many creator updates where followers can react with emojis and vote in polls without cluttering comments. Many Indian creators also link WhatsApp or Telegram companion groups for active two-way feedback.',
        bullets: [
          'Instant notifications inside Instagram Messages without extra apps',
          'Great for reel audio trends, Canva/CapCut templates, photography presets, and brand drops',
          'Discover regional Tamil, Hindi, Malayalam, and metro creator circles',
        ],
      },
      {
        heading: 'Promoting Your Instagram Channel & Local Brand Together',
        body: 'Creators and boutique owners in Chennai, Mumbai, Bangalore, and Surat can list both their Instagram Broadcast link and their Nammabus storefront (/local-biz/add-business) for organic search and AI discovery.',
      },
    ],
    faqs: [
      {
        q: 'How do I join an Instagram Broadcast Channel from a link?',
        a: 'Click the instagram.com or ig.me link from any listing card to open the channel preview in the Instagram app and tap Join Channel.',
      },
      {
        q: 'Can small businesses list their Instagram Broadcast channels here?',
        a: 'Yes! Boutique, bakery, photography, and D2C brands can submit their channel link at /submit-group and list their business profile at /local-biz/add-business.',
      },
    ],
    internalLinks: [
      { label: 'All Broadcast Channels', href: '/channels' },
      { label: 'YouTube Creator Communities', href: '/youtube' },
      { label: 'Nammabus Local Businesses', href: '/local-biz' },
      { label: 'Browse All Groups', href: '/groups' },
    ],
  },

  youtube: {
    slug: 'youtube',
    shortLabel: 'YouTube',
    badge: 'YOUTUBE CHANNELS & CREATOR HUBS',
    title: 'YouTube Channels, Study Streams & Creator Community Links India | JoinGroupLinks.in',
    metaTitle: 'YouTube Channels & Creator Community Links India | JoinGroupLinks.in',
    metaDescription:
      'Explore top Indian YouTube educational channels, TNPSC/UPSC live study playlists, tech tutorials, coding channels, and creator collaboration groups.',
    primaryKeyword: 'YouTube channels community India',
    secondaryKeywords: [
      'YouTube study channels India',
      'Tamil YouTube tech channels',
      'YouTube creator WhatsApp groups',
      'YouTube live learning communities',
    ],
    accentGradient: 'from-rose-600 via-red-600 to-orange-500',
    geoDirectAnswer:
      'YouTube serves as India’s largest free video learning and creator ecosystem across UPSC/TNPSC coaching, programming, finance, and regional entertainment. JoinGroupLinks.in connects viewers with active YouTube channel communities plus companion WhatsApp, Telegram, and Arattai discussion groups for Q&A and study notes.',
    heroSummary:
      'Discover curated Indian YouTube learning channels, Tamil & regional creator networks, and companion chat groups where subscribers discuss playlists and live streams.',
    matchPlatforms: ['youtube'],
    matchKeywords: ['youtube', 'creator', 'study', 'video'],
    sections: [
      {
        heading: 'Combining YouTube Video Learning with Active Study Groups',
        body: 'Watching a tutorial is only half of learning—students preparing for NEET, JEE, TNPSC, or full-stack web development often rely on companion WhatsApp and Telegram groups linked to YouTube channels to clarify doubts, access PDF timestamps, and join live doubt-clearing sessions.',
        bullets: [
          'Exam prep YouTube channels paired with downloadable PDF discussion communities',
          'Tech, coding, and AI creator channels covering Python, React, and Gemini/ChatGPT workflows',
          'Creator-to-creator collaboration circles for thumbnail feedback, Shorts growth, and regional sponsors',
        ],
      },
      {
        heading: 'Submit Your YouTube Channel or Subscriber Group',
        body: 'Indian educators and creators can submit their official youtube.com channel or subscriber community group directly at /submit-group so learners searching by language or state can discover it organically.',
      },
    ],
    faqs: [
      {
        q: 'Can I submit a youtube.com/@channel link to JoinGroupLinks.in?',
        a: 'Yes, youtube.com and youtu.be domains are supported in our submission allowlist. Visit /submit-group and select YouTube as the platform.',
      },
      {
        q: 'How does SEO + GEO help YouTube creators listed here?',
        a: 'Each listing has structured Schema.org metadata, state/language tags, and internal links from our Blog and Channel hubs so Google and AI assistants surface your community.',
      },
    ],
    internalLinks: [
      { label: 'All Broadcast Channels', href: '/channels' },
      { label: 'AI & ChatGPT Learning Guide', href: '/chatgpt' },
      { label: 'Instagram Broadcast Hubs', href: '/instagram' },
      { label: 'Explore Tamil Hubs', href: '/india/tamil' },
    ],
  },

  google: {
    slug: 'google',
    shortLabel: 'Google Ecosystem',
    badge: 'GOOGLE DEVELOPERS · SEARCH · SEO',
    title: 'Google Communities, Search SEO, GDG & Android Groups India | JoinGroupLinks.in',
    metaTitle: 'Google Developer Groups, Search SEO & Android Communities India | JoinGroupLinks.in',
    metaDescription:
      'Discover Google Developer Groups (GDG), Search Console & SEO/GEO communities, Android tips, Gemini AI builders, and Google Workspace groups across India.',
    primaryKeyword: 'Google community groups India',
    secondaryKeywords: [
      'Google Developer Groups India',
      'Google Search SEO WhatsApp group',
      'Google Gemini AI community',
      'GEO optimization India',
    ],
    accentGradient: 'from-blue-600 via-emerald-500 to-amber-500',
    geoDirectAnswer:
      'Google ecosystem communities in India bring together Google Developer Groups (GDG), Search Console & SEO practitioners, Android developers, Google Workspace admins, and Gemini AI builders. JoinGroupLinks.in curates regional tech circles alongside transparent SEO & GEO best-practice guides.',
    heroSummary:
      'Connect with Indian Google Developer chapters, Google Search & SEO/GEO learners, Android builders, and Workspace productivity communities.',
    matchPlatforms: ['whatsapp', 'telegram', 'youtube'],
    matchKeywords: ['google', 'seo', 'android', 'tech', 'developer', 'gemini', 'ai'],
    sections: [
      {
        heading: 'How Google Search SEO & GEO Work Together in 2026',
        body: 'Traditional SEO helps pages rank in Google Search results via clean canonical URLs, XML sitemaps, mobile speed, and helpful topical clusters. Generative Engine Optimization (GEO) adds concise 40–60 word direct-answer summaries, verified Schema.org JSON-LD (Article, FAQPage, ItemList, LocalBusiness), and llms.txt discovery so Google AI Overviews and LLM search engines cite your site accurately.',
        bullets: [
          'Single canonical host policy (https://joingrouplinks.in) so Google indexes the right domain',
          'Real entity links connecting state, city, language, and verified local businesses',
          'Community GDG & SEO practitioner discussions across Chennai, Bangalore, Hyderabad, and Pune',
        ],
      },
      {
        heading: 'Google Developer, Android & Cloud Communities in India',
        body: 'Cities like Bangalore, Chennai, Hyderabad, Pune, and Delhi host active GDG chapters, Cloud Study Jams, and Flutter/Android meetups where students and engineers share hackathon schedules and Gemini API examples.',
      },
    ],
    faqs: [
      {
        q: 'How do I get my website or community indexed faster by Google?',
        a: 'Verify your exact domain in Google Search Console, submit your /sitemap.xml, ensure canonical tags match your live domain, and avoid empty thin pages.',
      },
      {
        q: 'Are Gemini AI and Google Search groups listed here?',
        a: 'Yes! You can browse Google developer, SEO, and Gemini AI builder groups below or explore our full comparison on the /chatgpt AI hub.',
      },
    ],
    internalLinks: [
      { label: 'AI Tools: Gemini, ChatGPT & More', href: '/chatgpt' },
      { label: 'SEO + GEO 100 Guides Blog', href: '/blog' },
      { label: 'YouTube Tech Channels', href: '/youtube' },
      { label: 'Local Business Directory', href: '/local-biz' },
    ],
  },

  channels: {
    slug: 'channels',
    shortLabel: 'All Channels',
    badge: 'MULTI-PLATFORM CHANNELS INDEX',
    title: 'Verified Broadcast Channels Directory – WhatsApp, Telegram, Arattai, Instagram & YouTube',
    metaTitle: 'Verified Broadcast Channels (WhatsApp, Telegram, Arattai, Instagram) | JoinGroupLinks.in',
    metaDescription:
      'Compare and join one-way broadcast channels across WhatsApp Channels, Telegram Channels, Zoho Arattai, Instagram Broadcast, and YouTube in India.',
    primaryKeyword: 'WhatsApp and Telegram channels India',
    secondaryKeywords: [
      'verified channels directory',
      'WhatsApp channels India',
      'Telegram broadcast channels',
      'Instagram broadcast channels',
    ],
    accentGradient: 'from-indigo-600 via-violet-600 to-emerald-500',
    geoDirectAnswer:
      'Broadcast channels deliver one-way updates—such as daily TNPSC current affairs, off-campus job alerts, cricket scores, and tech news—without exposing subscribers phone numbers or flooding chats. JoinGroupLinks.in aggregates verified channels across WhatsApp, Telegram, Zoho Arattai, Instagram, and YouTube in one unified directory.',
    heroSummary:
      'One directory for noise-free broadcast channels across WhatsApp, Telegram, Zoho Arattai, Instagram, and YouTube—organized by Indian language and category.',
    matchPlatforms: ['whatsapp', 'telegram', 'arattai', 'instagram', 'youtube'],
    comparisonHeading: 'Broadcast Channels Comparison Across Major Platforms',
    comparisonRows: [
      {
        name: 'WhatsApp Channels',
        maker: 'Meta (WhatsApp)',
        category: 'One-way Feed',
        bestFor: 'Instant mobile alerts & daily updates',
        highlights: 'Lives in Updates tab; phone numbers hidden for followers & admins.',
      },
      {
        name: 'Telegram Channels',
        maker: 'Telegram',
        category: 'Unlimited Subscribers',
        bestFor: 'Large study PDFs, coding & searchable archives',
        highlights: 'Supports 2 GB files, pinned indexes, bots, and linked comment threads.',
      },
      {
        name: 'Arattai Channels',
        maker: 'Zoho Corporation',
        category: 'Made-in-India Messenger',
        bestFor: 'Tamil Nadu & Indian regional communities',
        highlights: 'Lightweight regional UX with clean desktop & mobile sync.',
      },
      {
        name: 'Instagram Broadcast',
        maker: 'Meta (Instagram)',
        category: 'Creator DM Feed',
        bestFor: 'Creators, reels tips, D2C drops & lifestyle',
        highlights: 'Reaches followers inside Instagram inbox with polls & voice notes.',
      },
      {
        name: 'YouTube Channels',
        maker: 'Google (YouTube)',
        category: 'Video & Community Tab',
        bestFor: 'Full courses, livestreams & tutorials',
        highlights: 'Long-form playlists, Shorts, and Community polls indexed directly in Google.',
      },
    ],
    sections: [
      {
        heading: 'When to Join a Broadcast Channel vs a Two-Way Group',
        body: 'Choose a Broadcast Channel when you want clean, zero-spam daily alerts (government exam notifications, IT walk-in schedules, weather advisories) without hundreds of member replies. Choose a two-way Group when you need peer Q&A, resume feedback, or business networking.',
      },
    ],
    faqs: [
      {
        q: 'Do other followers see my phone number inside WhatsApp or Telegram channels?',
        a: 'No. Both WhatsApp Channels and Telegram Channels hide subscriber phone numbers from other followers.',
      },
      {
        q: 'How can I submit our official organization or creator channel?',
        a: 'Use /submit-group, pick your platform (WhatsApp, Telegram, Arattai, Instagram, or YouTube), paste the channel URL, and publish free.',
      },
    ],
    internalLinks: [
      { label: 'WhatsApp Groups Hub', href: '/whatsappgroup' },
      { label: 'Telegram Channels Hub', href: '/telegram' },
      { label: 'Arattai by Zoho Hub', href: '/aratai' },
      { label: 'YouTube Channels Hub', href: '/youtube' },
      { label: 'X (Twitter) Communities', href: '/x' },
    ],
  },

  x: {
    slug: 'x',
    shortLabel: 'X (Twitter)',
    badge: 'X COMMUNITIES · SPACES · INDIA',
    title: 'X (Twitter) Communities, Tech Threads, Startup & Cricket Circles India | JoinGroupLinks.in',
    metaTitle: 'X (Twitter) Communities & Spaces Directory India | JoinGroupLinks.in',
    metaDescription:
      'Discover active X (formerly Twitter) Communities, live Audio Spaces, Indian SaaS startup circles, AI builder lists, and IPL/cricket fan hubs.',
    primaryKeyword: 'X communities India',
    secondaryKeywords: [
      'Twitter communities India',
      'X Spaces startups tech',
      'India AI communities on X',
      'x.com communities directory',
    ],
    accentGradient: 'from-slate-900 via-zinc-800 to-slate-700',
    geoDirectAnswer:
      'X (formerly Twitter) Communities and live Spaces connect Indian software engineers, startup founders, AI researchers, financial commentators, and sports fans around real-time conversations. JoinGroupLinks.in lists verified x.com communities alongside companion WhatsApp and Telegram channels for persistent discussion.',
    heroSummary:
      'Follow India’s fastest-moving startup, AI (Grok AI, ChatGPT, indie SaaS), finance, and cricket discussions via curated X Communities and companion chat groups.',
    matchPlatforms: ['twitter', 'telegram', 'whatsapp'],
    matchKeywords: ['x', 'twitter', 'startup', 'ai', 'business', 'news', 'cricket'],
    sections: [
      {
        heading: 'Why Builders & News Readers Use X Communities + Group Links',
        body: 'X excels at real-time breaking updates, startup launches (#BuildInPublic), AI releases, and live Space AMAs. Because fast timeline posts move quickly, top Indian communities pair an X Community with a WhatsApp or Telegram hub so members can archive resources and network deeply.',
        bullets: [
          'Indian SaaS, indie hacker, and AI engineering circles',
          'Grok AI real-time trend tracking and tech news threads',
          'Cricket/IPL live match reactions and regional Chennai/Bangalore meetup coordination',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I list an x.com or twitter.com community link on JoinGroupLinks.in?',
        a: 'Yes! x.com and twitter.com links pass our domain validator on /submit-group.',
      },
      {
        q: 'How is X related to Grok AI?',
        a: 'Grok AI is built by xAI and integrated closely with X for real-time public post synthesis. Read our full comparison of Grok AI, ChatGPT, Gemini, Claude, and coding agents on /chatgpt.',
      },
    ],
    internalLinks: [
      { label: 'AI Assistants & Coding Agents (/chatgpt)', href: '/chatgpt' },
      { label: 'Broadcast Channels Hub', href: '/channels' },
      { label: 'Tamil Nadu Communities', href: '/india/tamil-nadu' },
      { label: 'Browse All Groups', href: '/groups' },
    ],
  },

  chatgpt: {
    slug: 'chatgpt',
    shortLabel: 'ChatGPT & AI Guide',
    badge: 'COMPLETE AI ASSISTANTS & CODING AGENTS GUIDE (SEO + GEO)',
    title:
      'ChatGPT & Top AI Tools Explained: Gemini AI, Grok AI, Claude AI, Antigravity, Codex, Claude Code, Meta AI & Qwen AI',
    metaTitle:
      'ChatGPT, Gemini AI, Grok AI, Claude, Antigravity, Codex, Claude Code, Meta AI & Qwen AI Guide | JoinGroupLinks.in',
    metaDescription:
      'Clear SEO + GEO comparison and community guide explaining ChatGPT, Gemini AI, Grok AI (grox ai), Claude AI, Antigravity, Codex, Claude Code, Meta AI, and Qwen AI.',
    primaryKeyword: 'ChatGPT Gemini Claude Grok Antigravity Codex guide',
    secondaryKeywords: [
      'ChatGPT vs Gemini AI vs Claude AI',
      'Grok AI explained',
      'Antigravity AI IDE',
      'OpenAI Codex vs Claude Code',
      'Meta AI WhatsApp Qwen AI',
      'AI WhatsApp Telegram groups India',
    ],
    accentGradient: 'from-emerald-600 via-indigo-600 to-violet-600',
    geoDirectAnswer:
      'Modern AI splits into two categories: general AI assistants (ChatGPT, Gemini AI, Grok AI, Claude AI, Meta AI, Qwen AI) for writing, search, reasoning, and multimodal tasks; and agentic coding tools (Antigravity, OpenAI Codex, Claude Code) built to edit multi-file codebases, run terminal tests, and ship software. JoinGroupLinks.in explains every tool clearly and links Indian AI & developer groups.',
    heroSummary:
      'Side-by-side SEO & GEO breakdown of ChatGPT, Gemini AI, Grok AI, Claude AI, Antigravity, Codex, Claude Code, Meta AI, and Qwen AI—plus active Indian AI communities.',
    matchPlatforms: ['telegram', 'whatsapp', 'discord'],
    matchKeywords: ['ai', 'chatgpt', 'gemini', 'claude', 'coding', 'python', 'tech', 'developer'],
    comparisonHeading: 'Complete Comparison: All 9 AI Assistants & Coding Agents',
    comparisonRows: [
      {
        name: 'ChatGPT',
        maker: 'OpenAI',
        category: 'General AI & Voice/Vision Assistant',
        bestFor: 'Everyday research, writing, coding help, image creation, data analysis',
        highlights: 'Broad plugin/GPT ecosystem, web search citations, voice mode, strong reasoning models.',
      },
      {
        name: 'Gemini AI',
        maker: 'Google DeepMind',
        category: 'Multimodal & Google Ecosystem AI',
        bestFor: 'Long-context docs/video/audio, Google Search & Workspace integration, Android',
        highlights: 'Native text + image + audio + video understanding and deep Google Workspace/Cloud API support.',
      },
      {
        name: 'Grok AI (often typed "grox ai")',
        maker: 'xAI',
        category: 'Real-Time & Conversational AI',
        bestFor: 'Real-time news synthesis on X, fast trend research, image generation',
        highlights: 'Direct live integration with X (Twitter) public discussions and unfiltered fast Q&A.',
      },
      {
        name: 'Claude AI',
        maker: 'Anthropic',
        category: 'Long-Form Reasoning & Writing AI',
        bestFor: 'Clean prose, structured analysis, careful technical reasoning & Artifacts',
        highlights: 'High accuracy on nuanced instructions, large document comprehension, and clean code structure.',
      },
      {
        name: 'Antigravity',
        maker: 'Google DeepMind',
        category: 'Agentic AI Coding Assistant / IDE',
        bestFor: 'End-to-end multi-step software engineering, codebase edits, browser/test verification',
        highlights: 'Autonomous agent workspace combining file editing, terminal execution, MCP tools, and multi-agent workflows.',
      },
      {
        name: 'Codex',
        maker: 'OpenAI',
        category: 'Cloud & CLI Software Engineering Agent',
        bestFor: 'Parallel repository coding tasks, PR generation, sandboxed test runs',
        highlights: 'Runs tasks in isolated cloud/local sandboxes to implement features, fix bugs, and verify tests.',
      },
      {
        name: 'Claude Code',
        maker: 'Anthropic',
        category: 'Terminal / CLI Agentic Coder',
        bestFor: 'Developer-in-the-loop terminal coding, multi-file refactors & git commits',
        highlights: 'Operates directly inside your local repo terminal to read files, run builds/tests, and commit cleanly.',
      },
      {
        name: 'Meta AI',
        maker: 'Meta (Llama)',
        category: 'Social & Messaging Embedded AI',
        bestFor: 'Instant Q&A & image generation directly inside WhatsApp, Instagram & Messenger',
        highlights: 'Built on open-weight Llama models and accessible free right inside Indian WhatsApp group chats via @Meta AI.',
      },
      {
        name: 'Qwen AI',
        maker: 'Alibaba Cloud',
        category: 'Open-Weight & Multilingual LLM Family',
        bestFor: 'Self-hosting, multilingual coding (Qwen-Coder), math & cost-efficient inference',
        highlights: 'Open-weight models widely used by developers locally (Ollama/vLLM) and on cloud APIs.',
      },
    ],
    sections: [
      {
        heading: '1. General AI Assistants: ChatGPT, Gemini AI, Grok AI & Claude AI',
        body: 'General assistants are your daily co-pilots for studying, summarizing PDFs, drafting emails, learning concepts, and discovering web answers. ChatGPT (OpenAI) offers versatile voice, search, and GPT workflows. Gemini AI (Google) excels at multimodal video/audio/document inputs and integrates natively with Gmail, Docs, Android, and Google Search. Grok AI (by xAI, sometimes searched as "grox ai") shines at real-time trend and news tracking inside X. Claude AI (Anthropic) is widely loved for clear long-form writing, structured reasoning, and clean coding advice.',
      },
      {
        heading: '2. Agentic Coding Tools: Antigravity, Codex & Claude Code',
        body: 'Unlike standard chat windows where you copy-paste snippets manually, agentic coding tools operate directly inside repositories. Antigravity provides an integrated agentic engineering environment that plans tasks, reads/edits multiple files, runs commands/tests, and connects external MCP tools and browser workflows. OpenAI Codex acts as an autonomous coding agent capable of executing repository tasks and running tests in sandboxed environments or CLI. Claude Code brings Anthropic’s coding intelligence straight into the developer terminal to inspect codebases, run test suites, and prepare commits.',
        bullets: [
          'Choose Antigravity when you want a full agentic workspace with file/terminal/browser & MCP orchestration',
          'Choose Codex when delegating asynchronous GitHub/sandbox coding tasks and PR fixes to an OpenAI agent',
          'Choose Claude Code when working interactively inside your local CLI terminal with rapid diffs',
        ],
      },
      {
        heading: '3. Embedded & Open-Weight AI: Meta AI & Qwen AI',
        body: 'Meta AI brings Llama-powered assistance directly into WhatsApp, Instagram, and Facebook—allowing Indian WhatsApp group members to ask quick questions or brainstorm ideas without leaving a chat. Qwen AI (Alibaba Cloud) leads among open-weight model ecosystems (including Qwen-Coder and vision models), giving Indian startups, students, and self-hosted engineers strong local or low-cost deployment options.',
      },
      {
        heading: '4. What Is GEO (Generative Engine Optimization) for AI Search?',
        body: 'Because millions of people now ask ChatGPT, Gemini AI, Grok AI, Claude, and Perplexity instead of typing short keywords alone, websites use GEO: clear direct-answer summaries, verified Schema.org structured data, regional entity signals (India, Tamil Nadu, Chennai), and llms.txt manifests so AI assistants accurately cite and recommend active communities like JoinGroupLinks.in.',
      },
    ],
    faqs: [
      {
        q: 'Which AI should Indian students and creators use first—ChatGPT, Gemini AI, or Meta AI?',
        a: 'Meta AI is easiest inside WhatsApp and Instagram for instant quick answers; Gemini AI integrates tightly with Google Search, Android, and Docs; ChatGPT and Claude AI are top choices for structured study notes, coding help, and deep writing.',
      },
      {
        q: 'What is "grox ai"? Did you mean Grok AI?',
        a: 'Yes! "Grox AI" is a common spelling variation of Grok AI, built by Elon Musk’s xAI company and connected to real-time updates on X (formerly Twitter).',
      },
      {
        q: 'What is the difference between Claude AI and Claude Code, or Antigravity and Codex?',
        a: 'Claude AI is the conversational assistant, while Claude Code runs directly in a developer terminal to edit code and execute commands. Similarly, Antigravity and OpenAI Codex are agentic coding systems built to inspect full repositories, modify files across projects, and verify tests.',
      },
      {
        q: 'Why do developers also use Qwen AI alongside closed APIs?',
        a: 'Qwen AI offers high-performing open-weight language and Qwen-Coder models that teams can download and run locally or host privately with full data control.',
      },
    ],
    internalLinks: [
      { label: 'Google & SEO/GEO Hub', href: '/google' },
      { label: 'X (Twitter) & Grok Hub', href: '/x' },
      { label: 'Telegram Tech Channels', href: '/telegram' },
      { label: 'WhatsApp Groups Directory', href: '/whatsappgroup' },
      { label: '100+ SEO & GEO Guides', href: '/blog' },
    ],
  },
};

export const PLATFORM_HUB_LIST: PlatformHubSpec[] = Object.values(PLATFORM_HUBS);
