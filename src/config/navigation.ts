export interface ServiceItem {
  slug: string;
  href: string;
  index: string;
  label: string;
  shortDesc: string;
  sprintWindow: string;
  startingPrice: string;
  deliverables: string[];
  outcomeHeadline: string;
  outcomeDetail: string;
  featured?: boolean;
}

export interface MarketItem {
  slug: string;
  href: string;
  country: string;
  hubs: string;
  timezone: string;
  overlapWindow: string;
  currency: string;
  summary: string;
  highlights: string[];
}

export interface TrustGuarantee {
  id: string;
  title: string;
  detail: string;
}

export const BRAND_INFO = {
  name: '5Digital',
  domain: '5digital.net',
  email: 'hello@5digital.net',
  copyrightYear: 2026,
  logoSrc: '/assets/aistudio/5_61fefdc0.png',
  footerSummary:
    'Transparent, fixed-price web development, n8n workflow automation, and SaaS prototypes delivered in 4–12 days. 100% IP ownership.',
  operatingRegion:
    'Agile remote engineering from Pakistan · Serving startups and SMEs in Ireland, the Netherlands, Estonia, and across Europe.',
} as const;

export const SERVICES: ServiceItem[] = [
  {
    slug: 'web-development',
    href: '/web-development/',
    index: '01',
    label: 'Web Development',
    shortDesc:
      'High-converting business websites and landing pages built on WordPress and Next.js.',
    sprintWindow: '4–12 days',
    startingPrice: 'From $199',
    featured: true,
    deliverables: [
      'Mobile-first responsive UI on WordPress or Next.js & Tailwind',
      'Technical on-page SEO, JSON-LD schema, GA4 & Search Console setup',
      '95+ Google Lighthouse optimization and spam-protected lead forms',
      '14-day post-launch bug warranty and 100% code & domain ownership',
    ],
    outcomeHeadline: 'High-Performance Business Websites Built for Conversions',
    outcomeDetail:
      'Clean, lightweight, mobile-first websites engineered to turn European and international visitors into qualified leads. No bloated templates. No recurring agency lock-in.',
  },
  {
    slug: 'ai-automation',
    href: '/ai-automation/',
    index: '02',
    label: 'AI Automation',
    shortDesc:
      'Resilient n8n workflow integrations, CRM lead routing, and grounded AI support chatbots.',
    sprintWindow: '3–7 days',
    startingPrice: 'From $149',
    featured: true,
    deliverables: [
      'Self-hosted or cloud n8n workflows with error handling and webhook triggers',
      'Grounded AI chatbots trained strictly on your PDFs and URLs',
      'Multi-app syncing across HubSpot, Pipedrive, Stripe, Notion, Slack & Xero',
      'Client-owned API keys, JSON workflow exports, and full handover docs',
    ],
    outcomeHeadline: 'Practical AI Automation & Workflow Engineering for Growing Businesses',
    outcomeDetail:
      'Eliminate hours of manual copy-pasting, slow lead follow-ups, and disconnected apps with resilient n8n workflows and grounded AI support agents.',
  },
  {
    slug: 'saas-mvp-development',
    href: '/saas-mvp-development/',
    index: '03',
    label: 'SaaS MVP Prototypes',
    shortDesc:
      'Clickable and functional SaaS prototypes with auth, database schema, and core workflows.',
    sprintWindow: '7–12 days',
    startingPrice: 'From $249',
    featured: true,
    deliverables: [
      'Interactive core product workflow engineered for live customer pilots',
      'Supabase authentication, database schema, and Stripe checkout wiring',
      'Production deployment on Vercel or EU-region cloud infrastructure',
      '100% source code handover ready for seed technical due diligence',
    ],
    outcomeHeadline: 'Go from product specification to a clickable SaaS prototype in 7–12 days.',
    outcomeDetail:
      'Built for European founders validating B2B SaaS concepts before committing to full-time engineering overhead. Fixed scope, transparent milestones, and full Git ownership.',
  },
  {
    slug: 'seo-services',
    href: '/seo-services/',
    index: '04',
    label: 'SEO Services',
    shortDesc:
      'Technical SEO kickstart, crawl remediation, JSON-LD schema, and commercial intent pages.',
    sprintWindow: '3–7 days',
    startingPrice: 'From $99',
    deliverables: [
      'Crawlability, indexation, and Core Web Vitals technical remediation',
      'Commercial keyword taxonomy targeting Ireland, EU English, and global search',
      'Structured JSON-LD schema and internal link architecture',
      'Google Search Console setup and prioritized 90-day action roadmap',
    ],
    outcomeHeadline: 'Technical search foundations built for compounding B2B pipeline.',
    outcomeDetail:
      'We eliminate crawl bottlenecks, slow templates, and missing structured data first—giving small business websites clean technical visibility across European search.',
  },
  {
    slug: 'digital-marketing',
    href: '/digital-marketing/',
    index: '05',
    label: 'Digital Marketing',
    shortDesc:
      'Paid acquisition setups, GDPR consent tracking, and conversion-focused landing funnels.',
    sprintWindow: '4–5 days',
    startingPrice: 'From $149',
    deliverables: [
      'Google Ads & LinkedIn B2B campaign structure and negative keyword lists',
      'GDPR-aware Consent Mode v2 and clean conversion event tracking',
      'Dedicated conversion landing pages paired with A/B headline variants',
      'Clear weekly CPL and qualified lead attribution templates',
    ],
    outcomeHeadline: 'Measurable European acquisition campaigns backed by clean attribution.',
    outcomeDetail:
      'No vanity impression reports. We engineer conversion-ready landing pages, consent-safe tracking pipelines, and disciplined paid search setups tied directly to pipeline.',
  },
  {
    slug: 'ugc-video-ads',
    href: '/ugc-video-ads/',
    index: '06',
    label: 'UGC Video Ads',
    shortDesc:
      'Scripted direct-response creator ads and modular hook variations for paid social testing.',
    sprintWindow: '3–6 days',
    startingPrice: 'From $99',
    deliverables: [
      'Research-backed direct-response scripts with 3 opening hook variations',
      'Native vertical (9:16) and square (1:1) edits with crisp captions',
      'Clean raw footage + modular CTA cutdowns for Meta, TikTok, and LinkedIn',
      'Full perpetual commercial usage rights across paid and organic channels',
    ],
    outcomeHeadline: 'Structured video ad creatives engineered for systematic ROAS testing.',
    outcomeDetail:
      'We deliver scripted hook, body, and CTA matrices so your growth team can isolate winning direct-response angles on a fixed budget without monthly retainers.',
  },
];

export const MARKETS: MarketItem[] = [
  {
    slug: 'ireland',
    href: '/ireland/',
    country: 'Ireland',
    hubs: 'Dublin · Cork · Galway',
    timezone: 'GMT / IST',
    overlapWindow: '09:00–14:00 Irish Time',
    currency: 'USD ($) / EUR (€)',
    summary:
      'Supporting Irish startups, Enterprise Ireland-backed teams, and B2B SMEs with fixed-price web development and AI automation sprints under $500.',
    highlights: [
      'Direct morning overlap (09:00–14:00 Dublin time) for Slack standups and live reviews',
      'Fixed-scope sprints from $149–$499 with 50/50 milestone escrow protection',
      'GDPR-aware staging environments using synthetic test data by default',
    ],
  },
  {
    slug: 'netherlands',
    href: '/netherlands/',
    country: 'Netherlands',
    hubs: 'Amsterdam · Rotterdam · Utrecht · Eindhoven',
    timezone: 'CET / CEST',
    overlapWindow: '09:00–15:00 Amsterdam Time',
    currency: 'USD ($) / EUR (€)',
    summary:
      'Direct, no-fluff technical execution for Dutch scale-ups, logistics teams, and SMEs requiring n8n workflow automation and rapid web delivery.',
    highlights: [
      'Up to 6 hours of real-time CET collaboration overlap every weekday',
      'Direct communication style: written specs, transparent fixed pricing, zero account-manager layers',
      'EU-hosted infrastructure readiness (Hetzner, AWS Frankfurt/Ireland, self-hosted n8n)',
    ],
  },
  {
    slug: 'estonia',
    href: '/estonia/',
    country: 'Estonia',
    hubs: 'Tallinn · Tartu · e-Residency Founders',
    timezone: 'EET / EEST',
    overlapWindow: '09:00–16:00 Tallinn Time',
    currency: 'USD ($) / EUR (€)',
    summary:
      'Built for capital-efficient Estonian startups and EU e-Residency founders shipping SaaS MVP prototypes, automated onboarding flows, and fast web sites.',
    highlights: [
      '6+ hours of daily EET overlap for synchronous architecture and product reviews',
      'Lean fixed-price MVP builds starting at $249 aligned with bootstrapped founder runways',
      '100% clean IP handover compatible with European VC technical due diligence',
    ],
  },
];

export const TRUST_BADGES: TrustGuarantee[] = [
  {
    id: 'escrow',
    title: '50/50 Milestone Escrow',
    detail: '50% on scoped kickoff, 50% only after staging acceptance and handover.',
  },
  {
    id: 'nda',
    title: 'Mutual NDA Ready',
    detail: 'Signed before repository access, API keys, or commercial discovery.',
  },
  {
    id: 'gdpr',
    title: 'GDPR-Aware Data Hygiene',
    detail: 'Scoped least-privilege credentials, EU hosting defaults, zero PII in dev.',
  },
  {
    id: 'overlap',
    title: '4–6 Hr CET/GMT Overlap',
    detail: 'Guaranteed European weekday overlap from 09:00 to 15:00 CET via Slack & Meet.',
  },
];

export const TOP_NAV_LINKS = [
  { label: 'Pricing', href: '/pricing/' },
  { label: 'Process & Trust', href: '/process/' },
  { label: 'Free Resources', href: '/resources/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Sales Letter', href: '/sales-letter/' },
] as const;

export function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return `${cleaned}/`;
}
