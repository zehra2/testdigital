export interface CaseStudyRecord {
  index: string;
  slug: string;
  blogHref: string;
  title: string;
  shortSummary: string;
  image: string;
  tags: string[];
  targetKeyword: string;
  metaTitle: string;
  metaDescription: string;
  challenge: string;
  strategy: string[];
  results: string[];
}

export const CASE_STUDIES_DATA: CaseStudyRecord[] = [
  {
    index: '01',
    slug: 'case-study-mindengage-40k-revenue-seo-ads',
    blogHref: '/blog/case-study-mindengage-40k-revenue-seo-ads/',
    title: '$40,000+ In New Revenue — How MindEngage Scaled Rapidly With SEO + Ads',
    shortSummary:
      'As an affordable online mental health care platform, MindEngage.com achieved a dramatic surge in keyword visibility, search rankings, and qualified patient bookings.',
    image: '/images/case-studies/case-study-01.png',
    tags: ['$40K+ Revenue', 'Keyword Visibility Surge', 'SEO + Ads'],
    targetKeyword: 'mental health platform seo and ads case study',
    metaTitle: 'Case Study: $40,000+ New Revenue for MindEngage via SEO + Ads | 5Digital',
    metaDescription:
      'How MindEngage.com scaled to $40,000+ in new revenue using 5Digital’s combined technical SEO and precision paid acquisition strategy.',
    challenge:
      'MindEngage.com needed consistent, high-intent patient bookings in a competitive online healthcare category without burning budget on broad, unqualified clicks.',
    strategy: [
      'Audited commercial-intent healthcare search terms and rebuilt core service landing pages.',
      'Aligned Google Search Ads with high-converting landing copy and clear booking CTAs.',
      'Implemented technical SEO, schema markup, and clean conversion tracking.',
    ],
    results: [
      '$40,000+ in documented new revenue.',
      'Dramatic increase in keyword visibility and Page 1 search rankings.',
      'Predictable inbound patient acquisition pipeline.',
    ],
  },
  {
    index: '02',
    slug: 'case-study-462k-impressions-11k-clicks-seo-ads',
    blogHref: '/blog/case-study-462k-impressions-11k-clicks-seo-ads/',
    title: '462.2K Impressions & 11.5K Clicks In Just 3 Months — SEO + Ads',
    shortSummary:
      'Combined organic search dominance with precision paid campaigns to create a compounding 3-month acquisition engine.',
    image: '/images/case-studies/case-study-02.png',
    tags: ['462.2K Impressions', '11.5K Clicks', '3 Months'],
    targetKeyword: 'seo and google ads growth case study 3 months',
    metaTitle: 'Case Study: 462.2K Impressions & 11.5K Clicks in 3 Months | 5Digital',
    metaDescription:
      'See how 5Digital combined organic SEO with precision paid ad campaigns to generate 462.2K impressions and 11.5K clicks in 90 days.',
    challenge:
      'Relying on paid ads alone drove up customer acquisition costs, while organic traffic lacked commercial keyword targeting.',
    strategy: [
      'Paired high-CTR paid search campaigns with long-tail organic content clusters.',
      'Eliminated wasted ad spend with strict negative keyword filtering.',
      'Tracked every impression, click, and conversion across a unified 90-day sprint.',
    ],
    results: [
      '462,200+ targeted search impressions in 3 months.',
      '11,500+ qualified clicks driven to high-converting pages.',
      'Lower blended CPA by combining organic + paid visibility.',
    ],
  },
  {
    index: '03',
    slug: 'case-study-dr-lisa-moodle-lms-50k-year',
    blogHref: '/blog/case-study-dr-lisa-moodle-lms-50k-year/',
    title: "From $10K Wasted to $50K/Year — Dr. Lisa's Custom Moodle LMS",
    shortSummary:
      'Replaced $10K/6-month developer churn with a custom Moodle LMS that scaled course sales to $50K/year in 12 months.',
    image: '/images/case-studies/case-study-03.png',
    tags: ['Custom LMS Built', '$50K/Year Revenue', '12 Months'],
    targetKeyword: 'custom moodle lms development case study',
    metaTitle: 'Case Study: From $10K Wasted to $50K/Year With Custom Moodle LMS | 5Digital',
    metaDescription:
      'How 5Digital rescued Dr. Lisa’s online course platform by building a scalable Moodle LMS that generated $50K/year in 12 months.',
    challenge:
      'Dr. Lisa was burning $10,000 every six months on fragmented developers who failed to ship a reliable course delivery and checkout experience.',
    strategy: [
      'Architected and deployed a clean, open-source Moodle LMS tailored to her curriculum.',
      'Streamlined student enrollment, payment integration, and automated onboarding.',
      'Eliminated ongoing developer lock-in with full ownership and documentation.',
    ],
    results: [
      'Scaled course revenue to $50,000/year within 12 months.',
      'Stopped recurring $10K/6-month agency waste.',
      '100% reliable self-owned learning platform.',
    ],
  },
  {
    index: '04',
    slug: 'case-study-14-keywords-page-1-in-15-days',
    blogHref: '/blog/case-study-14-keywords-page-1-in-15-days/',
    title: 'Page 1 for 14 Keywords in Just 15 Days (KGR + On-Page + GMB)',
    shortSummary:
      'Combined On-Page SEO, Keyword Golden Ratio (KGR) targeting, and Google Business Profile optimization to drive 1.6K impressions in month one.',
    image: '/images/case-studies/case-study-04.png',
    tags: ['14 Keywords Page 1', '15 Days', '1.6K Impressions'],
    targetKeyword: 'kgr seo strategy page 1 in 15 days case study',
    metaTitle: 'Case Study: Brand New Website Ranked Page 1 for 14 Keywords in 15 Days | 5Digital',
    metaDescription:
      'How a brand new website hit Google Page 1 for 14 keywords in 15 days using KGR keyword research, On-Page SEO, and GMB optimization.',
    challenge:
      'A brand-new domain had zero authority, zero indexed service pages, and needed fast local search traction without waiting 12 months.',
    strategy: [
      'Identified low-competition, high-intent Keyword Golden Ratio (KGR) search terms.',
      'Built clean semantic On-Page SEO architecture with valid JSON-LD schema.',
      'Claimed and optimized Google Business Profile (GMB) for local map pack visibility.',
    ],
    results: [
      '14 commercial keywords ranked on Google Page 1 within 15 days.',
      '1,600+ organic impressions in the very first month.',
      'Immediate local discovery momentum for a new domain.',
    ],
  },
  {
    index: '05',
    slug: 'case-study-music-brand-doubled-clients-60-days',
    blogHref: '/blog/case-study-music-brand-doubled-clients-60-days/',
    title: 'How a Growing Music Brand Doubled Clients in 60 Days',
    shortSummary:
      'Moved a music production brand from Page 6 obscurity to 2x client growth in 60 days via website redesign, advanced SEO, and rebranding.',
    image: '/images/case-studies/case-study-05.png',
    tags: ['2x Client Growth', '60 Days', 'Full Overhaul'],
    targetKeyword: 'music studio website redesign and seo case study',
    metaTitle: 'Case Study: Music Brand Doubled Clients in 60 Days With Redesign & SEO | 5Digital',
    metaDescription:
      'From Page 6 invisibility to 2x client growth in 60 days: see how 5Digital rebuilt a music production brand’s website, mobile UX, and SEO.',
    challenge:
      'Despite a strong offline reputation, the studio was buried on Page 6 for "music production studio", suffered broken mobile UX, and had no clear booking path.',
    strategy: [
      'Delivered a high-converting website redesign matching their creative quality.',
      'Fixed mobile speed, navigation, and direct inquiry funnels.',
      'Implemented technical + local SEO optimization and a cohesive creative rebrand.',
    ],
    results: [
      'Doubled active client bookings in just 60 days.',
      'Eliminated mobile bounce and friction on studio inquiry pages.',
      'Stronger organic rankings for core studio keywords.',
    ],
  },
  {
    index: '06',
    slug: 'case-study-custom-crm-automation-workflow',
    blogHref: '/blog/case-study-custom-crm-automation-workflow/',
    title: 'Custom CRM Automation Eliminates Manual Tasks & Saves Annually',
    shortSummary:
      'Built a custom CRM that automated the entire client management pipeline, eliminating manual spreadsheets and recurring SaaS bloat.',
    image: '/images/case-studies/case-study-06.png',
    tags: ['Full Automation', 'Zero Manual Drag', 'Custom CRM'],
    targetKeyword: 'custom crm automation case study',
    metaTitle: 'Case Study: Custom CRM Automation Eliminates Manual Client Work | 5Digital',
    metaDescription:
      'How a custom-built CRM automated client onboarding, status tracking, and follow-ups while reducing annual software overhead.',
    challenge:
      'Manual client tracking across disconnected spreadsheets and rigid SaaS tools was costing hours every week and causing follow-up delays.',
    strategy: [
      'Mapped the end-to-end client lifecycle from lead capture to onboarding.',
      'Engineered a lightweight custom CRM tailored to their exact workflow.',
      'Automated notifications, status updates, and repetitive admin tasks.',
    ],
    results: [
      '100% automated client management pipeline.',
      'Saved $100+ annually on redundant tool overhead plus hours of weekly admin.',
      'Zero dropped leads or manual data-entry errors.',
    ],
  },
  {
    index: '07',
    slug: 'case-study-30-year-la-restaurant-branding-meta-ads',
    blogHref: '/blog/case-study-30-year-la-restaurant-branding-meta-ads/',
    title: '30-Year L.A. Institution — Full Branding & Meta Ad Campaigns',
    shortSummary:
      'Delivered full branding and localized Meta ad campaigns for a 30-year-old Los Angeles Pakistani-Indian cuisine specialist.',
    image: '/images/case-studies/case-study-07.png',
    tags: ['Brand Awareness', 'Meta Ads', '30-Year Legacy'],
    targetKeyword: 'restaurant meta ads and branding case study',
    metaTitle: 'Case Study: 30-Year L.A. Cuisine Brand Scaling With Meta Ads | 5Digital',
    metaDescription:
      'How 5Digital modernized a 30-year-old Los Angeles restaurant brand with cohesive creative direction and high-engagement Meta ad campaigns.',
    challenge:
      'A beloved 30-year Los Angeles culinary institution needed to reach younger local diners and drive consistent online engagement without losing its heritage.',
    strategy: [
      'Crafted refreshed visual branding and appetite-first creative assets.',
      'Launched geo-targeted Meta ad campaigns focused on local reach and engagement.',
      'Structured ad hooks around signature dishes and 30-year authenticity.',
    ],
    results: [
      'High local brand awareness and comment/share engagement across L.A.',
      'Consistent click-throughs to menu and reservation channels.',
      'Modernized digital presence honoring a 30-year legacy.',
    ],
  },
  {
    index: '08',
    slug: 'case-study-1-5m-impressions-86k-clicks-renewable-energy',
    blogHref: '/blog/case-study-1-5m-impressions-86k-clicks-renewable-energy/',
    title: '1.5M Impressions, 600K Reach & 86K+ Clicks Across 5 Campaigns',
    shortSummary:
      'Accelerated lead generation for a UNIDO-recognized renewable energy innovator with 1.5M impressions and 86,000+ clicks.',
    image: '/images/case-studies/case-study-08.png',
    tags: ['1.5M Impressions', '600K Reach', '86K+ Clicks'],
    targetKeyword: 'b2b lead generation 1.5m impressions case study',
    metaTitle: 'Case Study: 1.5M Impressions & 86K+ Clicks for Renewable Energy Innovator | 5Digital',
    metaDescription:
      'How 5 targeted campaigns delivered 1.5M impressions, 600K reach, and 86,000+ clicks for a UNIDO-recognized renewable energy brand.',
    challenge:
      'An innovative renewable energy company needed large-scale market education and qualified B2B/consumer lead generation across multiple regions.',
    strategy: [
      'Designed 5 segmented campaigns targeting distinct buyer awareness stages.',
      'Paired authority-building UNIDO recognition proof with clear lead capture flows.',
      'Continuously rotated creatives to sustain high click-through rates at scale.',
    ],
    results: [
      '1,500,000+ total impressions across 5 campaigns.',
      '600,000+ unique people reached.',
      '86,000+ clicks driving qualified lead generation.',
    ],
  },
  {
    index: '09',
    slug: 'case-study-oraati-2100-leads-on-318-ad-spend',
    blogHref: '/blog/case-study-oraati-2100-leads-on-318-ad-spend/',
    title: '2,100+ Leads & PKR 430K+ Revenue on Just $318 Ad Spend (Oraati)',
    shortSummary:
      'Drove 2,100+ leads, 164K+ reach, and 7,700+ clicks for Oraati across 4 campaigns on a $318.40 budget.',
    image: '/images/case-studies/case-study-09.png',
    tags: ['2,100+ Leads', '$318 Ad Spend', 'PKR 430K+ Revenue'],
    targetKeyword: 'micro budget meta ads 2100 leads case study',
    metaTitle: 'Case Study: 2,100+ Leads & PKR 430K+ Revenue on $318 Ad Spend | 5Digital',
    metaDescription:
      'Massive ROI on a micro-budget: see how 5Digital generated 2,100+ leads and PKR 430K+ revenue for Oraati on just $318.40 in ad spend.',
    challenge:
      'Oraati needed high-volume lead generation and direct sales on a strict micro-budget of $318.40 with zero room for wasted impressions.',
    strategy: [
      'Tested 4 tightly focused campaigns with direct-response creative hooks.',
      'Optimized audience targeting and landing flow for ultra-low cost per lead.',
      'Scaled winning ad sets immediately while cutting underperformers.',
    ],
    results: [
      '2,100+ qualified leads generated on $318.40 total ad spend (~$0.15/lead).',
      'PKR 430,000+ in attributed revenue.',
      '164,000+ reach, 40,859 impressions, and 7,700+ clicks.',
    ],
  },
];
