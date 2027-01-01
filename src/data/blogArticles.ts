import { CASE_STUDIES_DATA } from './caseStudiesData';

export interface BlogArticleMeta {
  slug: string;
  href: string;
  category: string;
  readTime: string;
  publishedDate: string;
  publishedIso: string;
  targetKeyword: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  excerpt: string;
  relatedServiceLabel: string;
  relatedServiceHref: string;
}

export const BLOG_ARTICLES: BlogArticleMeta[] = [
  {
    slug: 'how-much-does-small-business-website-cost',
    href: '/blog/how-much-does-small-business-website-cost/',
    category: 'Web Development & Economics',
    readTime: '4 min read',
    publishedDate: 'December 2026',
    publishedIso: '2026-12-10',
    targetKeyword: 'how much does a small business website cost',
    metaTitle: 'How Much Does a Small Business Website Cost in 2026–2027? | 5Digital',
    metaDescription:
      'A transparent breakdown of small business website costs across Europe—comparing DIY builders, local agencies, and fixed-price remote sprints.',
    h1: 'How Much Does a Small Business Website Cost in 2026–2027?',
    excerpt:
      'A transparent breakdown comparing DIY website builders, €2,500–€8,000+ local agencies, and fixed-price remote sprints under $500 across Ireland, the Netherlands, and Europe.',
    relatedServiceLabel: 'Web Development Packages',
    relatedServiceHref: '/web-development/',
  },
  {
    slug: 'what-is-n8n-workflow-automation-for-business',
    href: '/blog/what-is-n8n-workflow-automation-for-business/',
    category: 'AI & Workflow Automation',
    readTime: '4 min read',
    publishedDate: 'December 2026',
    publishedIso: '2026-12-10',
    targetKeyword: 'what is n8n workflow automation',
    metaTitle: 'What Is n8n and How Can Small Businesses Use It to Automate Work?',
    metaDescription:
      'Discover how n8n workflow automation connects your website forms, CRM, and OpenAI agents without expensive per-task SaaS fees.',
    h1: 'What Is n8n and How Can Small Businesses Use It to Automate Work?',
    excerpt:
      'How fair-code n8n automation connects website forms, HubSpot/Pipedrive CRM, Stripe, and OpenAI agents on predictable EU hosting without per-task Zapier fees.',
    relatedServiceLabel: 'AI & n8n Workflow Automation Sprints',
    relatedServiceHref: '/ai-automation/',
  },
  {
    slug: 'how-much-does-saas-mvp-development-cost',
    href: '/blog/how-much-does-saas-mvp-development-cost/',
    category: 'SaaS MVP & Startups',
    readTime: '4 min read',
    publishedDate: 'December 2026',
    publishedIso: '2026-12-10',
    targetKeyword: 'how much does SaaS MVP development cost',
    metaTitle: 'How Much Does SaaS MVP Development Cost for Early-Stage Founders?',
    metaDescription:
      'Learn how startup founders validate software ideas with clickable prototypes ($249) and focused micro-MVPs ($499) before spending tens of thousands.',
    h1: 'How Much Does SaaS MVP Development Cost for Early-Stage Founders?',
    excerpt:
      'Why early-stage founders split software validation into a $249 clickable Figma prototype and a $499 single-feature micro-SaaS MVP before committing major capital.',
    relatedServiceLabel: 'SaaS MVP & Rapid Prototyping Sprints',
    relatedServiceHref: '/saas-mvp-development/',
  },
  {
    slug: '90-plus-powerful-hashtag-sets-instagram-growth',
    href: '/blog/90-plus-powerful-hashtag-sets-instagram-growth/',
    category: 'Social Growth & SEO Research',
    readTime: '6 min read',
    publishedDate: 'January 2027',
    publishedIso: '2027-01-01',
    targetKeyword: '90+ powerful hashtag sets for instagram',
    metaTitle: '90+ Powerful Hashtag Sets for Instagram Growth (Fitness, Yoga & Mindset) | 5Digital',
    metaDescription:
      'Download 90+ curated Instagram hashtag sets for fitness, yoga, meditation, and mindset pages—paired with 5Digital research on the 100K–1M volume sweet spot.',
    h1: '90+ Powerful Hashtag Sets for Instagram Growth (Backed by 2027 Reach Research)',
    excerpt:
      'Why stuffing 30 mega-hashtags kills organic reach—and how to rotate our 90 curated Fitness, Yoga, and Mindset hashtag sets using the 3-Tier Volume Formula.',
    relatedServiceLabel: 'Download 90+ Hashtag Sets PDF',
    relatedServiceHref: '/resources/',
  },
  {
    slug: 'how-to-get-100-followers-a-day-on-instagram',
    href: '/blog/how-to-get-100-followers-a-day-on-instagram/',
    category: 'Social & Creator Growth',
    readTime: '5 min read',
    publishedDate: 'January 2027',
    publishedIso: '2027-01-01',
    targetKeyword: 'how to get 100 followers a day on instagram',
    metaTitle: 'How to Get 100 Followers a Day on Instagram Without Paid Ads | 5Digital',
    metaDescription:
      'Learn the 4-pillar organic Instagram growth system: aspirational visual storytelling, 6pm GMT timing, vertical framing, and daily 20-account engagement loops.',
    h1: 'How to Get 100 Followers a Day on Instagram Without Paid Ads',
    excerpt:
      'A practical breakdown of our 12-page Instagram Growth Playbook—covering aspirational positioning, 4:5 portrait framing, peak posting windows, and organic outreach loops.',
    relatedServiceLabel: 'UGC Video Ads & Creative Sprints',
    relatedServiceHref: '/ugc-video-ads/',
  },
  {
    slug: 'free-ai-prompts-copywriting-ecommerce-n8n',
    href: '/blog/free-ai-prompts-copywriting-ecommerce-n8n/',
    category: 'AI Prompts & E-Commerce CRO',
    readTime: '5 min read',
    publishedDate: 'January 2027',
    publishedIso: '2027-01-01',
    targetKeyword: 'free ai prompts for copywriting and ecommerce',
    metaTitle: '60+ Free AI Prompts for Copywriting, E-Commerce CRO & n8n Automation | 5Digital',
    metaDescription:
      'Access 60+ free downloadable PDF prompt packs using the CRAFT framework, YouMind-style landing page hooks, and PromptBase studio visual recipes.',
    h1: '60+ Free AI Prompts for Copywriting, E-Commerce CRO & n8n Automation',
    excerpt:
      'How to use structured CRAFT prompts and conversion copywriting frameworks to ship high-converting landing pages, ad hooks, and n8n workflows faster.',
    relatedServiceLabel: 'Explore All 62+ Free PDFs',
    relatedServiceHref: '/resources/',
  },
  ...CASE_STUDIES_DATA.map((cs) => ({
    slug: cs.slug,
    href: cs.blogHref,
    category: `Case Study ${cs.index}`,
    readTime: '3 min read',
    publishedDate: 'January 2027',
    publishedIso: '2027-01-02',
    targetKeyword: cs.targetKeyword,
    metaTitle: cs.metaTitle,
    metaDescription: cs.metaDescription,
    h1: cs.title,
    excerpt: cs.shortSummary,
    relatedServiceLabel: 'Read Full 90-Day Sales Letter',
    relatedServiceHref: '/sales-letter/',
  })),
];
