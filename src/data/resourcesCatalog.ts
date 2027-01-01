export type ResourceCategory =
  | 'All'
  | 'Copywriting & Hooks'
  | 'AI Prompts & Agents'
  | 'Social & Viral Growth'
  | 'E-Commerce & Ads'
  | 'SEO & Content'
  | 'Image & Design Prompts'
  | 'Productivity & SaaS';

export interface ResourceItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  hookHeadline: string;
  category: Exclude<ResourceCategory, 'All'>;
  format: string;
  pagesOrSize: string;
  valueAnchor: string;
  priceLabel: string;
  badge: string;
  coverImage?: string;
  downloadUrl: string;
  downloadFilename: string;
  ctaLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  highlights: string[];
  chapters: { title: string; summary: string }[];
  seoKeywords: string[];
}

export const RESOURCE_CATEGORIES: ResourceCategory[] = [
  'All',
  'Copywriting & Hooks',
  'AI Prompts & Agents',
  'Social & Viral Growth',
  'E-Commerce & Ads',
  'SEO & Content',
  'Image & Design Prompts',
  'Productivity & SaaS',
];

export const FREE_RESOURCES: ResourceItem[] = [
  {
    "id": "ig-90-hashtag-sets-pdf",
    "slug": "90-plus-powerful-hashtag-sets-instagram-growth",
    "title": "90+ Powerful Hashtag Sets for Fitness, Yoga, Mindset & Business",
    "subtitle": "90 Curated Niche Sets (2,700+ Tags) + 5Digital Reach Research",
    "hookHeadline": "Stop guessing hashtags or getting buried in 50M-post feeds. Rotate 90 proven niche sets engineered for the 100K-1M discovery sweet spot.",
    "category": "Social & Viral Growth",
    "format": "PDF Hashtag Vault",
    "pagesOrSize": "90 Sets · 24 KB",
    "valueAnchor": "$35 Value",
    "priceLabel": "Free ($0)",
    "badge": "New · 90+ Sets",
    "downloadUrl": "/downloads/90-plus-powerful-hashtag-sets-instagram-growth.pdf",
    "downloadFilename": "90-Plus-Powerful-Hashtag-Sets-Instagram-Growth.pdf",
    "ctaLabel": "Download 90+ Hashtags PDF",
    "secondaryHref": "/blog/90-plus-powerful-hashtag-sets-instagram-growth/",
    "secondaryLabel": "Read Research Guide",
    "highlights": [
      "31 Fitness & Gym hashtag sets + 27 Meditation & Yoga sets + 32 Motivation & Mindset sets",
      "5Digital 3-Tier Volume Formula (Broad + 100K-1M Sweet Spot + Micro-Niche)",
      "Anti-throttling rotation schedule & peak 6pm GMT posting windows",
      "Copy-paste ready blocks for Instagram Reels, Carousels & Stories"
    ],
    "chapters": [
      {
        "title": "5Digital Research: The 3-Tier Hashtag Formula",
        "summary": "How to mix 3-5 broad tags, 10-12 mid-volume tags (100K-1M), and 5-8 micro-niche tags to maximize Explore reach."
      },
      {
        "title": "Part 1: Fitness & Gym (Sets 1-31)",
        "summary": "31 ready-to-paste sets covering strength training, bodybuilding, calisthenics, home workouts, and nutrition."
      },
      {
        "title": "Part 2: Meditation, Yoga & Mindfulness (Sets 32-58)",
        "summary": "27 sets tailored for yoga instructors, wellness studios, mindfulness coaches, and spiritual creators."
      },
      {
        "title": "Part 3: Motivation, Mindset & Entrepreneurs (Sets 59-90)",
        "summary": "32 sets built for founders, business coaches, quote pages, and personal development brands."
      }
    ],
    "seoKeywords": [
      "90+ powerful hashtag sets",
      "instagram hashtag sets pdf",
      "fitness yoga mindset hashtags",
      "free instagram hashtags download"
    ]
  },
  {
    "id": "ig-100-followers-pdf",
    "slug": "how-to-get-100-followers-a-day-on-instagram",
    "title": "How To Get 100 Followers a Day On Instagram",
    "subtitle": "The 12-Page Organic Growth & Visual Storytelling Playbook",
    "hookHeadline": "Stop posting into the void. Turn casual scrollers into daily followers with a repeatable organic system\u2014no paid ads required.",
    "category": "Social & Viral Growth",
    "format": "PDF Playbook",
    "pagesOrSize": "12 Pages \u00b7 616 KB",
    "valueAnchor": "$29 Value",
    "priceLabel": "Free ($0)",
    "badge": "Most Downloaded",
    "coverImage": "/images/resources/instagram-100-followers-guide.jpg",
    "downloadUrl": "/downloads/how-to-get-100-followers-a-day-on-instagram.pdf",
    "downloadFilename": "How-To-Get-100-Followers-a-Day-On-Instagram.pdf",
    "ctaLabel": "Download Free PDF",
    "secondaryHref": "/ugc-video-ads/",
    "secondaryLabel": "Need UGC Video Ads?",
    "highlights": [
      "Why 'selling a dream' & aspirational positioning beats corporate broadcasts",
      "Exact posting cadence (1\u20133x/day), 6pm GMT timing & portrait framing",
      "The 100K\u20131M hashtag sweet spot + news-jacking tactics",
      "Daily 20-account engagement loop + 45+ proven high-growth niches"
    ],
    "chapters": [
      {
        "title": "01. Seller of Dreams & Value Proposition",
        "summary": "Shift from dry product specs to aspirational lifestyle storytelling."
      },
      {
        "title": "02. Visual Editing & Video Impact",
        "summary": "Practical workflows for Lightroom/Premiere and stock customization."
      },
      {
        "title": "03. Posting Cadence & Hashtags",
        "summary": "Maximize vertical feed space, 6pm GMT windows, and 30-tag tiers."
      },
      {
        "title": "04. Engagement Loops & 45+ Niches",
        "summary": "Compounding growth via outreach, Live/Stories, and niche selection."
      }
    ],
    "seoKeywords": [
      "free instagram growth pdf",
      "how to get 100 followers a day on instagram",
      "organic instagram playbook"
    ]
  },
  {
    "id": "pack-01-high-converting-landing-",
    "slug": "high-converting-landing-page-hero-subhead-prompts",
    "title": "High-Converting Landing Page Hero & Subhead Prompts",
    "subtitle": "YouMind Style \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Stop losing 70% of visitors in 3 seconds. Craft crystal-clear hero headlines and value propositions that convert cold traffic.",
    "category": "Copywriting & Hooks",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 3 KB",
    "valueAnchor": "$29 Value",
    "priceLabel": "Free ($0)",
    "badge": "YouMind Style",
    "downloadUrl": "/downloads/high-converting-landing-page-hero-subhead-prompts.pdf",
    "downloadFilename": "high-converting-landing-page-hero-subhead-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "3-Second Value Proposition Formula",
      "Objection-Busting Subheadline",
      "CTA Microcopy Matrix"
    ],
    "chapters": [
      {
        "title": "3-Second Value Proposition Formula",
        "summary": "Act as a senior conversion copywriter. Given [PRODUCT], [TARGET AUDIENCE], and [MAIN PAIN], write 5 hero headlines under 10 words ..."
      },
      {
        "title": "Objection-Busting Subheadline",
        "summary": "Rewrite this subheadline to remove skepticism without hype: [DRAFT]. Include one concrete proof metric and a risk-reversal cue...."
      },
      {
        "title": "CTA Microcopy Matrix",
        "summary": "Generate 6 action-oriented CTA button pairs (primary + secondary) that emphasize immediate value instead of generic 'Submit' or 'L..."
      }
    ],
    "seoKeywords": [
      "high converting landing page hero subhead prompts",
      "free copywriting & hooks pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-02-direct-response-meta-tik",
    "slug": "direct-response-meta-tiktok-ad-hook-matrix",
    "title": "Direct-Response Meta & TikTok Ad Hook Matrix",
    "subtitle": "YouMind Style \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "50 battle-tested 3-second scroll-stopping hooks engineered for lower CPA and higher thumb-stop rates.",
    "category": "Copywriting & Hooks",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 3 KB",
    "valueAnchor": "$39 Value",
    "priceLabel": "Free ($0)",
    "badge": "YouMind Style",
    "downloadUrl": "/downloads/direct-response-meta-tiktok-ad-hook-matrix.pdf",
    "downloadFilename": "direct-response-meta-tiktok-ad-hook-matrix.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Pattern-Interrupt Opening Hook",
      "Problem-Agitate-Solve Ad Script",
      "Comment-Bait & Engagement Angle"
    ],
    "chapters": [
      {
        "title": "Pattern-Interrupt Opening Hook",
        "summary": "Generate 10 first-line video hooks for [PRODUCT] using Contrarian Truth, Costly Mistake, and Before/After Transformation angles...."
      },
      {
        "title": "Problem-Agitate-Solve Ad Script",
        "summary": "Write a 30-second UGC script for [OFFER] with visual b-roll cues, spoken hook, 2 proof points, and a direct response CTA...."
      },
      {
        "title": "Comment-Bait & Engagement Angle",
        "summary": "Create 5 native-feeling ad captions that spark genuine questions in the comments to boost algorithmic reach...."
      }
    ],
    "seoKeywords": [
      "direct response meta tiktok ad hook matrix",
      "free copywriting & hooks pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-03-e-commerce-product-descr",
    "slug": "e-commerce-product-description-benefit-stack-prompts",
    "title": "E-Commerce Product Description & Benefit-Stack Prompts",
    "subtitle": "YouMind Style \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Turn dry SKU specs into desire-driven product pages that lift add-to-cart rates across Shopify and WooCommerce.",
    "category": "E-Commerce & Ads",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 3 KB",
    "valueAnchor": "$29 Value",
    "priceLabel": "Free ($0)",
    "badge": "YouMind Style",
    "downloadUrl": "/downloads/e-commerce-product-description-benefit-stack-prompts.pdf",
    "downloadFilename": "e-commerce-product-description-benefit-stack-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Feature-to-Outcome Translator",
      "Above-the-Fold Offer Stack",
      "FAQ Micro-Objection Block"
    ],
    "chapters": [
      {
        "title": "Feature-to-Outcome Translator",
        "summary": "Convert these 5 technical specs [SPECS] into sensory, buyer-focused bullet points showing how each improves daily life...."
      },
      {
        "title": "Above-the-Fold Offer Stack",
        "summary": "Write a scannable product summary box: 1-line transformation promise, 3 check-mark benefits, and 1 shipping/guarantee trust line...."
      },
      {
        "title": "FAQ Micro-Objection Block",
        "summary": "List the top 4 buyer hesitations for [PRODUCT] and write concise 2-sentence answers that reinforce confidence...."
      }
    ],
    "seoKeywords": [
      "e commerce product description benefit stack prompts",
      "free e-commerce & ads pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-04-abandoned-cart-post-purc",
    "slug": "abandoned-cart-post-purchase-email-sequence-prompts",
    "title": "Abandoned Cart & Post-Purchase Email Sequence Prompts",
    "subtitle": "YouMind Style \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Recover 12\u201318% of lost checkouts with a 4-part automated email flow that feels human, not pushy.",
    "category": "E-Commerce & Ads",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$35 Value",
    "priceLabel": "Free ($0)",
    "badge": "YouMind Style",
    "downloadUrl": "/downloads/abandoned-cart-post-purchase-email-sequence-prompts.pdf",
    "downloadFilename": "abandoned-cart-post-purchase-email-sequence-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "1-Hour Helpful Reminder Email",
      "24-Hour Social Proof & Urgency Email",
      "Post-Purchase Onboarding & Upsell"
    ],
    "chapters": [
      {
        "title": "1-Hour Helpful Reminder Email",
        "summary": "Write a plain-text style cart recovery email sent 1 hour after abandonment. Helpful tone, zero discount, direct link back to cart...."
      },
      {
        "title": "24-Hour Social Proof & Urgency Email",
        "summary": "Draft Email #2 featuring a customer transformation quote, 3 key guarantees, and a clean CTA...."
      },
      {
        "title": "Post-Purchase Onboarding & Upsell",
        "summary": "Create a thank-you email that reduces buyer's remorse and introduces a complementary product at 48 hours...."
      }
    ],
    "seoKeywords": [
      "abandoned cart post purchase email sequence prompts",
      "free e-commerce & ads pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-05-linkedin-b2b-thought-lea",
    "slug": "linkedin-b2b-thought-leadership-viral-carousel-prompts",
    "title": "LinkedIn B2B Thought-Leadership & Viral Carousel Prompts",
    "subtitle": "YouMind Style \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Build founder authority and inbound B2B pipeline with structured LinkedIn posts and swipeable carousels.",
    "category": "Social & Viral Growth",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 3 KB",
    "valueAnchor": "$29 Value",
    "priceLabel": "Free ($0)",
    "badge": "YouMind Style",
    "downloadUrl": "/downloads/linkedin-b2b-thought-leadership-viral-carousel-prompts.pdf",
    "downloadFilename": "linkedin-b2b-thought-leadership-viral-carousel-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Contrarian Industry Breakdown",
      "8-Slide Carousel Outline",
      "Build-in-Public Case Study"
    ],
    "chapters": [
      {
        "title": "Contrarian Industry Breakdown",
        "summary": "Write a 180-word LinkedIn post challenging [COMMON MYTH] in [INDUSTRY]. Open with a punchy 1-line hook, 3 short bullets, and a dis..."
      },
      {
        "title": "8-Slide Carousel Outline",
        "summary": "Structure an 8-slide educational LinkedIn carousel on [TOPIC]: Slide 1 hook, Slides 2-6 actionable steps, Slide 7 summary, Slide 8..."
      },
      {
        "title": "Build-in-Public Case Study",
        "summary": "Turn these raw project numbers [METRICS] into a credible founder story highlighting the bottleneck, fix, and lesson...."
      }
    ],
    "seoKeywords": [
      "linkedin b2b thought leadership viral carousel prompts",
      "free social & viral growth pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-06-youtube-title-thumbnail-",
    "slug": "youtube-title-thumbnail-hook-retention-script-prompts",
    "title": "YouTube Title, Thumbnail Hook & Retention Script Prompts",
    "subtitle": "YouMind Style \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Pair high-CTR curiosity-gap titles with 30-second intro scripts that keep viewers watching past the drop-off.",
    "category": "Social & Viral Growth",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$35 Value",
    "priceLabel": "Free ($0)",
    "badge": "YouMind Style",
    "downloadUrl": "/downloads/youtube-title-thumbnail-hook-retention-script-prompts.pdf",
    "downloadFilename": "youtube-title-thumbnail-hook-retention-script-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "CTR Title & Thumbnail Pairing",
      "0:00\u20130:30 Retention Hook",
      "Pattern-Reset Transition Lines"
    ],
    "chapters": [
      {
        "title": "CTR Title & Thumbnail Pairing",
        "summary": "Generate 8 YouTube title + 3-word thumbnail text pairs for [TOPIC] balancing curiosity gap with clear viewer payoff...."
      },
      {
        "title": "0:00\u20130:30 Retention Hook",
        "summary": "Write a 30-second video intro that validates the click immediately, previews the payoff, and opens a curiosity loop...."
      },
      {
        "title": "Pattern-Reset Transition Lines",
        "summary": "Provide 5 mid-video transition phrases to re-engage viewers before each new chapter...."
      }
    ],
    "seoKeywords": [
      "youtube title thumbnail hook retention script prompts",
      "free social & viral growth pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-07-cold-email-outreach-foll",
    "slug": "cold-email-outreach-follow-up-sequence-prompts",
    "title": "Cold Email Outreach & Follow-Up Sequence Prompts",
    "subtitle": "YouMind Style \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Book B2B discovery calls without sounding like a template\u2014personalized, under-90-word cold emails.",
    "category": "Copywriting & Hooks",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$39 Value",
    "priceLabel": "Free ($0)",
    "badge": "YouMind Style",
    "downloadUrl": "/downloads/cold-email-outreach-follow-up-sequence-prompts.pdf",
    "downloadFilename": "cold-email-outreach-follow-up-sequence-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Trigger-Based First Touch",
      "Value-First Bump Email",
      "Graceful Breakup Email"
    ],
    "chapters": [
      {
        "title": "Trigger-Based First Touch",
        "summary": "Write a 75-word cold email to a [ROLE] at [COMPANY] referencing [RECENT TRIGGER], one relevant outcome, and a low-friction yes/no ..."
      },
      {
        "title": "Value-First Bump Email",
        "summary": "Draft a 3-sentence follow-up sharing a specific audit observation or benchmark without asking 'just checking in'...."
      },
      {
        "title": "Graceful Breakup Email",
        "summary": "Write a polite closing email that leaves the door open and summarizes the core value in one line...."
      }
    ],
    "seoKeywords": [
      "cold email outreach follow up sequence prompts",
      "free copywriting & hooks pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-08-saas-onboarding-activati",
    "slug": "saas-onboarding-activation-microcopy-prompts",
    "title": "SaaS Onboarding & Activation Microcopy Prompts",
    "subtitle": "YouMind Style \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Cut Day-1 churn with crisp empty states, checklist labels, and tooltip copy that guide users to their aha moment.",
    "category": "Productivity & SaaS",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$29 Value",
    "priceLabel": "Free ($0)",
    "badge": "YouMind Style",
    "downloadUrl": "/downloads/saas-onboarding-activation-microcopy-prompts.pdf",
    "downloadFilename": "saas-onboarding-activation-microcopy-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Empty State Action Prompt",
      "3-Step Onboarding Checklist",
      "Upgrade Nudge Without Friction"
    ],
    "chapters": [
      {
        "title": "Empty State Action Prompt",
        "summary": "Write encouraging empty-state copy for [FEATURE] with a clear 1-line benefit and a single primary action button...."
      },
      {
        "title": "3-Step Onboarding Checklist",
        "summary": "Create concise, verb-first checklist step titles and 1-sentence descriptions to activate a new [SAAS] user in under 3 minutes...."
      },
      {
        "title": "Upgrade Nudge Without Friction",
        "summary": "Draft a contextual upgrade banner when a user hits [LIMIT], focusing on unlocked capability rather than restriction...."
      }
    ],
    "seoKeywords": [
      "saas onboarding activation microcopy prompts",
      "free productivity & saas pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-09-high-trust-case-study-cu",
    "slug": "high-trust-case-study-customer-story-prompts",
    "title": "High-Trust Case Study & Customer Story Prompts",
    "subtitle": "YouMind Style \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Turn happy client outcomes into structured proof assets that close enterprise and SME deals faster.",
    "category": "Copywriting & Hooks",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$29 Value",
    "priceLabel": "Free ($0)",
    "badge": "YouMind Style",
    "downloadUrl": "/downloads/high-trust-case-study-customer-story-prompts.pdf",
    "downloadFilename": "high-trust-case-study-customer-story-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Before-Bridge-After Narrative",
      "Pull-Quote Extractor",
      "1-Slide Sales Deck Summary"
    ],
    "chapters": [
      {
        "title": "Before-Bridge-After Narrative",
        "summary": "Structure a 400-word case study from these notes [NOTES]: Client Context, The Bottleneck, The Sprint Solution, Measurable Results...."
      },
      {
        "title": "Pull-Quote Extractor",
        "summary": "Extract 3 punchy, metric-backed customer quotes from this interview transcript [TRANSCRIPT]...."
      },
      {
        "title": "1-Slide Sales Deck Summary",
        "summary": "Condense the case study into a 3-bullet executive snapshot for sales proposals...."
      }
    ],
    "seoKeywords": [
      "high trust case study customer story prompts",
      "free copywriting & hooks pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-10-sales-page-objection-cru",
    "slug": "sales-page-objection-crushing-faq-prompts",
    "title": "Sales Page Objection-Crushing FAQ Prompts",
    "subtitle": "YouMind Style \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Turn your FAQ section into a silent closer that resolves pricing, timeline, and trust doubts.",
    "category": "Copywriting & Hooks",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$25 Value",
    "priceLabel": "Free ($0)",
    "badge": "YouMind Style",
    "downloadUrl": "/downloads/sales-page-objection-crushing-faq-prompts.pdf",
    "downloadFilename": "sales-page-objection-crushing-faq-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Top 7 Buyer Doubts",
      "Empathetic Proof-Backed Answers",
      "Risk-Reversal Guarantee Box"
    ],
    "chapters": [
      {
        "title": "Top 7 Buyer Doubts",
        "summary": "Identify the 7 sharpest objections a skeptical buyer has before purchasing [OFFER] at [PRICE]...."
      },
      {
        "title": "Empathetic Proof-Backed Answers",
        "summary": "Write concise FAQ answers that validate the concern, explain the safeguard, and link to proof...."
      },
      {
        "title": "Risk-Reversal Guarantee Box",
        "summary": "Draft a clear, plain-English guarantee statement that eliminates perceived buyer risk...."
      }
    ],
    "seoKeywords": [
      "sales page objection crushing faq prompts",
      "free copywriting & hooks pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-11-newsletter-growth-curate",
    "slug": "newsletter-growth-curated-issue-prompts",
    "title": "Newsletter Growth & Curated Issue Prompts",
    "subtitle": "YouMind Style \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Write skimmable, high-open-rate weekly newsletters readers actually forward to their team.",
    "category": "Social & Viral Growth",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$25 Value",
    "priceLabel": "Free ($0)",
    "badge": "YouMind Style",
    "downloadUrl": "/downloads/newsletter-growth-curated-issue-prompts.pdf",
    "downloadFilename": "newsletter-growth-curated-issue-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "5-Part Weekly Issue Template",
      "Open-Rate Subject Line Matrix",
      "Referral & Forward CTA"
    ],
    "chapters": [
      {
        "title": "5-Part Weekly Issue Template",
        "summary": "Draft a newsletter issue on [TOPIC] using: 1-line opener, Deep Dive (3 insights), Curated Tool/Link, Quick Win, and Reader Prompt...."
      },
      {
        "title": "Open-Rate Subject Line Matrix",
        "summary": "Generate 10 subject line + preview text pairs under 45 characters using curiosity, utility, and specificity...."
      },
      {
        "title": "Referral & Forward CTA",
        "summary": "Write a natural 2-sentence footer asking readers to forward the issue to one colleague...."
      }
    ],
    "seoKeywords": [
      "newsletter growth curated issue prompts",
      "free social & viral growth pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-12-short-form-reels-tiktok-",
    "slug": "short-form-reels-tiktok-3-second-hook-vault",
    "title": "Short-Form Reels & TikTok 3-Second Hook Vault",
    "subtitle": "YouMind Style \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Stop the scroll in the first 3 seconds with visual + spoken hook formulas for creators and brands.",
    "category": "Social & Viral Growth",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$29 Value",
    "priceLabel": "Free ($0)",
    "badge": "YouMind Style",
    "downloadUrl": "/downloads/short-form-reels-tiktok-3-second-hook-vault.pdf",
    "downloadFilename": "short-form-reels-tiktok-3-second-hook-vault.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Visual + Text Overlay Combos",
      "Listicle & Framework Script",
      "Save & Share Trigger Ending"
    ],
    "chapters": [
      {
        "title": "Visual + Text Overlay Combos",
        "summary": "Create 8 short-form video openers pairing a 5-word on-screen text hook with a specific camera action...."
      },
      {
        "title": "Listicle & Framework Script",
        "summary": "Write a 45-second '3 Mistakes / 3 Fixes' script for [NICHE] with punchy pacing...."
      },
      {
        "title": "Save & Share Trigger Ending",
        "summary": "Draft 5 closing lines designed to trigger bookmarks and DM shares...."
      }
    ],
    "seoKeywords": [
      "short form reels tiktok 3 second hook vault",
      "free social & viral growth pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-13-brand-voice-positioning-",
    "slug": "brand-voice-positioning-manifesto-generator-prompts",
    "title": "Brand Voice & Positioning Manifesto Generator Prompts",
    "subtitle": "YouMind Style \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Define a sharp, unmistakable brand voice so every landing page, email, and ad sounds cohesive.",
    "category": "Copywriting & Hooks",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$29 Value",
    "priceLabel": "Free ($0)",
    "badge": "YouMind Style",
    "downloadUrl": "/downloads/brand-voice-positioning-manifesto-generator-prompts.pdf",
    "downloadFilename": "brand-voice-positioning-manifesto-generator-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Voice & Tone Guardrails",
      "Category Positioning Statement",
      "AI Style System Prompt"
    ],
    "chapters": [
      {
        "title": "Voice & Tone Guardrails",
        "summary": "Define a brand voice matrix for [BRAND] with 4 'We Are / We Are Not' pairs and vocabulary rules...."
      },
      {
        "title": "Category Positioning Statement",
        "summary": "Write a crisp positioning statement: For [TARGET] who [NEED], [BRAND] is the [CATEGORY] that [DIFFERENTIATOR]...."
      },
      {
        "title": "AI Style System Prompt",
        "summary": "Compile these brand rules into a reusable system prompt for ChatGPT/Claude...."
      }
    ],
    "seoKeywords": [
      "brand voice positioning manifesto generator prompts",
      "free copywriting & hooks pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-14-press-release-product-hu",
    "slug": "press-release-product-hunt-launch-kit-prompts",
    "title": "Press Release & Product Hunt Launch Kit Prompts",
    "subtitle": "YouMind Style \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Launch your SaaS or digital product with maker comments, taglines, and press angles that earn upvotes.",
    "category": "Productivity & SaaS",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$29 Value",
    "priceLabel": "Free ($0)",
    "badge": "YouMind Style",
    "downloadUrl": "/downloads/press-release-product-hunt-launch-kit-prompts.pdf",
    "downloadFilename": "press-release-product-hunt-launch-kit-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Maker First Comment Blueprint",
      "60-Char Tagline Variations",
      "Launch Day Social Thread"
    ],
    "chapters": [
      {
        "title": "Maker First Comment Blueprint",
        "summary": "Write an authentic Product Hunt maker comment covering: why we built it, who it's for, key workflows, and special launch offer...."
      },
      {
        "title": "60-Char Tagline Variations",
        "summary": "Generate 10 punchy product taglines under 60 characters with zero buzzwords...."
      },
      {
        "title": "Launch Day Social Thread",
        "summary": "Draft a 6-post launch thread highlighting live demos and customer wins...."
      }
    ],
    "seoKeywords": [
      "press release product hunt launch kit prompts",
      "free productivity & saas pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-15-webinar-lead-magnet-regi",
    "slug": "webinar-lead-magnet-registration-page-prompts",
    "title": "Webinar & Lead Magnet Registration Page Prompts",
    "subtitle": "YouMind Style \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Boost opt-in conversion rates with curiosity-driven bullet points and clear takeaway promises.",
    "category": "Copywriting & Hooks",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$25 Value",
    "priceLabel": "Free ($0)",
    "badge": "YouMind Style",
    "downloadUrl": "/downloads/webinar-lead-magnet-registration-page-prompts.pdf",
    "downloadFilename": "webinar-lead-magnet-registration-page-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "3 Fascination Bullets",
      "Host Credibility Bio",
      "Confirmation Page Next Step"
    ],
    "chapters": [
      {
        "title": "3 Fascination Bullets",
        "summary": "Write 5 'What You'll Learn' bullet points using specific numbers and hidden-mechanism framing...."
      },
      {
        "title": "Host Credibility Bio",
        "summary": "Condense [BIO] into a 2-sentence authority blurb focused on relevant results...."
      },
      {
        "title": "Confirmation Page Next Step",
        "summary": "Write thank-you page copy that drives calendar adds and pre-event engagement...."
      }
    ],
    "seoKeywords": [
      "webinar lead magnet registration page prompts",
      "free copywriting & hooks pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-16-pricing-page-tier-naming",
    "slug": "pricing-page-tier-naming-anchor-copy-prompts",
    "title": "Pricing Page Tier Naming & Anchor Copy Prompts",
    "subtitle": "YouMind Style \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Frame your packages clearly so buyers self-select the right tier without decision paralysis.",
    "category": "E-Commerce & Ads",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$29 Value",
    "priceLabel": "Free ($0)",
    "badge": "YouMind Style",
    "downloadUrl": "/downloads/pricing-page-tier-naming-anchor-copy-prompts.pdf",
    "downloadFilename": "pricing-page-tier-naming-anchor-copy-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Buyer-Persona Tier Naming",
      "Value-Anchored Feature Table",
      "Enterprise / Custom CTA"
    ],
    "chapters": [
      {
        "title": "Buyer-Persona Tier Naming",
        "summary": "Suggest 3 clear tier names and 1-line 'Best for...' subtitles for [PRODUCT]...."
      },
      {
        "title": "Value-Anchored Feature Table",
        "summary": "Group [FEATURES] into 3 logical categories with plain-English tooltips...."
      },
      {
        "title": "Enterprise / Custom CTA",
        "summary": "Write a low-friction custom-quote box for high-ticket buyers...."
      }
    ],
    "seoKeywords": [
      "pricing page tier naming anchor copy prompts",
      "free e-commerce & ads pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-17-customer-testimonial-rev",
    "slug": "customer-testimonial-review-mining-prompts",
    "title": "Customer Testimonial & Review Mining Prompts",
    "subtitle": "YouMind Style \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Extract high-converting copy straight from your customers' own words in reviews and support tickets.",
    "category": "E-Commerce & Ads",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$25 Value",
    "priceLabel": "Free ($0)",
    "badge": "YouMind Style",
    "downloadUrl": "/downloads/customer-testimonial-review-mining-prompts.pdf",
    "downloadFilename": "customer-testimonial-review-mining-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Voice-of-Customer Extractor",
      "Headline-Ready Review Formatter",
      "Review Request Email"
    ],
    "chapters": [
      {
        "title": "Voice-of-Customer Extractor",
        "summary": "Analyze these customer reviews [REVIEWS] and extract the top 5 emotional phrases, pain points, and unexpected benefits...."
      },
      {
        "title": "Headline-Ready Review Formatter",
        "summary": "Turn raw reviews into short headline + quote cards without altering meaning...."
      },
      {
        "title": "Review Request Email",
        "summary": "Write a 3-sentence post-delivery review request that yields detailed, specific answers...."
      }
    ],
    "seoKeywords": [
      "customer testimonial review mining prompts",
      "free e-commerce & ads pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-18-b2b-webinar-follow-up-de",
    "slug": "b2b-webinar-follow-up-demo-booking-prompts",
    "title": "B2B Webinar Follow-Up & Demo Booking Prompts",
    "subtitle": "YouMind Style \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Convert webinar attendees and no-shows into qualified pipeline within 48 hours.",
    "category": "Copywriting & Hooks",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$25 Value",
    "priceLabel": "Free ($0)",
    "badge": "YouMind Style",
    "downloadUrl": "/downloads/b2b-webinar-follow-up-demo-booking-prompts.pdf",
    "downloadFilename": "b2b-webinar-follow-up-demo-booking-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Attendee Replay + Next Step",
      "No-Show Quick Summary",
      "Sales Handoff Context Note"
    ],
    "chapters": [
      {
        "title": "Attendee Replay + Next Step",
        "summary": "Write a warm follow-up email with timestamped highlights and a 15-minute audit/demo link...."
      },
      {
        "title": "No-Show Quick Summary",
        "summary": "Draft a concise summary email for registrants who missed the live session...."
      },
      {
        "title": "Sales Handoff Context Note",
        "summary": "Summarize attendee poll/Q&A data into a 3-line brief for sales...."
      }
    ],
    "seoKeywords": [
      "b2b webinar follow up demo booking prompts",
      "free copywriting & hooks pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-19-seasonal-flash-sale-e-co",
    "slug": "seasonal-flash-sale-e-commerce-promo-prompts",
    "title": "Seasonal & Flash-Sale E-Commerce Promo Prompts",
    "subtitle": "YouMind Style \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Run profitable seasonal campaigns with urgency that protects brand equity.",
    "category": "E-Commerce & Ads",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$29 Value",
    "priceLabel": "Free ($0)",
    "badge": "YouMind Style",
    "downloadUrl": "/downloads/seasonal-flash-sale-e-commerce-promo-prompts.pdf",
    "downloadFilename": "seasonal-flash-sale-e-commerce-promo-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "3-Day Launch Arc",
      "SMS & Banner Micro-Copy",
      "Bundle Offer Framing"
    ],
    "chapters": [
      {
        "title": "3-Day Launch Arc",
        "summary": "Plan a 3-email promo arc: Early Access, Main Offer + Proof, Final Hours Countdown...."
      },
      {
        "title": "SMS & Banner Micro-Copy",
        "summary": "Write 6 high-clarity sitewide announcement bar and SMS alerts under 140 characters...."
      },
      {
        "title": "Bundle Offer Framing",
        "summary": "Frame a product bundle to emphasize savings and complementary use...."
      }
    ],
    "seoKeywords": [
      "seasonal flash sale e commerce promo prompts",
      "free e-commerce & ads pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-20-founder-story-about-page",
    "slug": "founder-story-about-page-conversion-prompts",
    "title": "Founder Story & About Page Conversion Prompts",
    "subtitle": "YouMind Style \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Turn your About page from a dry bio into a trust-building asset that converts warm leads.",
    "category": "Copywriting & Hooks",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$25 Value",
    "priceLabel": "Free ($0)",
    "badge": "YouMind Style",
    "downloadUrl": "/downloads/founder-story-about-page-conversion-prompts.pdf",
    "downloadFilename": "founder-story-about-page-conversion-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Origin & Mission Narrative",
      "Operating Principles Grid",
      "Soft Transition CTA"
    ],
    "chapters": [
      {
        "title": "Origin & Mission Narrative",
        "summary": "Write a 300-word founder story connecting [PROBLEM SEEN] to [HOW WE BUILT IT]...."
      },
      {
        "title": "Operating Principles Grid",
        "summary": "Draft 4 concrete company principles backed by real operational habits...."
      },
      {
        "title": "Soft Transition CTA",
        "summary": "Add a natural bridge from your story into booking an audit or viewing packages...."
      }
    ],
    "seoKeywords": [
      "founder story about page conversion prompts",
      "free copywriting & hooks pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-21-the-craft-prompt-enginee",
    "slug": "the-craft-prompt-engineering-master-cheatsheet",
    "title": "The CRAFT Prompt Engineering Master Cheatsheet",
    "subtitle": "Manduks CRAFT \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Master Context, Role, Action, Format, and Tone (CRAFT) to get 10x sharper outputs from ChatGPT, Claude, and Gemini.",
    "category": "AI Prompts & Agents",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 3 KB",
    "valueAnchor": "$39 Value",
    "priceLabel": "Free ($0)",
    "badge": "Manduks CRAFT",
    "downloadUrl": "/downloads/the-craft-prompt-engineering-master-cheatsheet.pdf",
    "downloadFilename": "the-craft-prompt-engineering-master-cheatsheet.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "CRAFT Master Template",
      "Few-Shot Output Calibrator",
      "Self-Critique Refinement Loop"
    ],
    "chapters": [
      {
        "title": "CRAFT Master Template",
        "summary": "Context: [BACKGROUND]. Role: Act as [EXPERT]. Action: [TASK]. Format: Return as [STRUCTURE]. Tone: [STYLE]. Constraints: [LIMITS]...."
      },
      {
        "title": "Few-Shot Output Calibrator",
        "summary": "Here are 2 examples of ideal output: [EX1], [EX2]. Now process [NEW INPUT] matching the exact structure and brevity...."
      },
      {
        "title": "Self-Critique Refinement Loop",
        "summary": "Review your previous answer for vague claims, missing edge cases, and fluff. Rewrite it to be twice as concise...."
      }
    ],
    "seoKeywords": [
      "the craft prompt engineering master cheatsheet",
      "free ai prompts & agents pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-22-chatgpt-claude-system-pe",
    "slug": "chatgpt-claude-system-persona-architecture-pack",
    "title": "ChatGPT & Claude System Persona Architecture Pack",
    "subtitle": "Manduks CRAFT \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Build reusable specialist AI personas for marketing, engineering, operations, and executive strategy.",
    "category": "AI Prompts & Agents",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$35 Value",
    "priceLabel": "Free ($0)",
    "badge": "Manduks CRAFT",
    "downloadUrl": "/downloads/chatgpt-claude-system-persona-architecture-pack.pdf",
    "downloadFilename": "chatgpt-claude-system-persona-architecture-pack.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Senior Strategist Persona",
      "Strict Editor Persona",
      "Decision-Matrix Advisor"
    ],
    "chapters": [
      {
        "title": "Senior Strategist Persona",
        "summary": "You are a pragmatic B2B growth strategist. Always ask 2 clarifying questions if scope is ambiguous, then present options in a comp..."
      },
      {
        "title": "Strict Editor Persona",
        "summary": "You are a ruthless technical editor. Cut passive voice, buzzwords, and filler. Preserve all facts and metrics...."
      },
      {
        "title": "Decision-Matrix Advisor",
        "summary": "Evaluate [OPTIONS] across Cost, Speed, Risk, and Upside using a 1\u20135 weighted scorecard...."
      }
    ],
    "seoKeywords": [
      "chatgpt claude system persona architecture pack",
      "free ai prompts & agents pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-23-zero-hallucination-rag-d",
    "slug": "zero-hallucination-rag-document-qa-prompt-pack",
    "title": "Zero-Hallucination RAG & Document QA Prompt Pack",
    "subtitle": "Manduks CRAFT \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Keep AI support bots and research assistants strictly grounded in your PDFs, docs, and knowledge base.",
    "category": "AI Prompts & Agents",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$39 Value",
    "priceLabel": "Free ($0)",
    "badge": "Manduks CRAFT",
    "downloadUrl": "/downloads/zero-hallucination-rag-document-qa-prompt-pack.pdf",
    "downloadFilename": "zero-hallucination-rag-document-qa-prompt-pack.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Strict Citation Guardrail",
      "Conflict & Gap Detector",
      "Executive Doc Synthesizer"
    ],
    "chapters": [
      {
        "title": "Strict Citation Guardrail",
        "summary": "Answer ONLY using the provided context. Cite the exact section/page. If the answer is not in the context, reply: 'Not covered in t..."
      },
      {
        "title": "Conflict & Gap Detector",
        "summary": "Compare [DOC A] and [DOC B] and list any contradictions, outdated figures, or missing steps...."
      },
      {
        "title": "Executive Doc Synthesizer",
        "summary": "Summarize this 20-page document into: 3 Key Decisions, 5 Action Items, and Open Risks...."
      }
    ],
    "seoKeywords": [
      "zero hallucination rag document qa prompt pack",
      "free ai prompts & agents pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-24-n8n-zapier-ai-workflow-t",
    "slug": "n8n-zapier-ai-workflow-triage-prompt-templates",
    "title": "n8n & Zapier AI Workflow Triage Prompt Templates",
    "subtitle": "Manduks CRAFT \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Structured JSON-output prompts designed specifically for n8n OpenAI/Gemini nodes and webhook automation.",
    "category": "AI Prompts & Agents",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 3 KB",
    "valueAnchor": "$39 Value",
    "priceLabel": "Free ($0)",
    "badge": "Manduks CRAFT",
    "downloadUrl": "/downloads/n8n-zapier-ai-workflow-triage-prompt-templates.pdf",
    "downloadFilename": "n8n-zapier-ai-workflow-triage-prompt-templates.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Inbound Lead Classifier (JSON)",
      "Support Ticket Router",
      "CRM Enrichment Normalizer"
    ],
    "chapters": [
      {
        "title": "Inbound Lead Classifier (JSON)",
        "summary": "Classify this lead message into category (web|ai|seo|other), urgency (high|med|low), and extract company, budget, and 1-line summa..."
      },
      {
        "title": "Support Ticket Router",
        "summary": "Determine sentiment, product area, and whether this ticket requires human escalation. Output strict JSON...."
      },
      {
        "title": "CRM Enrichment Normalizer",
        "summary": "Clean and standardize this messy form submission into title-cased names, ISO country code, and domain...."
      }
    ],
    "seoKeywords": [
      "n8n zapier ai workflow triage prompt templates",
      "free ai prompts & agents pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-25-automated-customer-suppo",
    "slug": "automated-customer-support-escalation-prompts",
    "title": "Automated Customer Support & Escalation Prompts",
    "subtitle": "Manduks CRAFT \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Draft empathetic, accurate support replies that resolve common issues on the first touch.",
    "category": "AI Prompts & Agents",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$29 Value",
    "priceLabel": "Free ($0)",
    "badge": "Manduks CRAFT",
    "downloadUrl": "/downloads/automated-customer-support-escalation-prompts.pdf",
    "downloadFilename": "automated-customer-support-escalation-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Empathetic First-Response",
      "Refund / Policy Explanation",
      "Escalation Summary Brief"
    ],
    "chapters": [
      {
        "title": "Empathetic First-Response",
        "summary": "Acknowledge [ISSUE], explain the exact next step in 2 sentences, and give a clear timeline...."
      },
      {
        "title": "Refund / Policy Explanation",
        "summary": "Explain [POLICY] politely without robotic legalese, offering the best available alternative...."
      },
      {
        "title": "Escalation Summary Brief",
        "summary": "Summarize this 12-message ticket thread into 4 bullet points for Tier-2 engineering...."
      }
    ],
    "seoKeywords": [
      "automated customer support escalation prompts",
      "free ai prompts & agents pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-26-code-review-refactoring-",
    "slug": "code-review-refactoring-security-audit-prompts",
    "title": "Code Review, Refactoring & Security Audit Prompts",
    "subtitle": "Manduks CRAFT \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Catch bugs, N+1 queries, XSS/CSRF risks, and duplicated logic before merging PRs.",
    "category": "AI Prompts & Agents",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$35 Value",
    "priceLabel": "Free ($0)",
    "badge": "Manduks CRAFT",
    "downloadUrl": "/downloads/code-review-refactoring-security-audit-prompts.pdf",
    "downloadFilename": "code-review-refactoring-security-audit-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Senior PR Reviewer",
      "Clean Refactor Planner",
      "Unit Test Generator"
    ],
    "chapters": [
      {
        "title": "Senior PR Reviewer",
        "summary": "Review this diff for correctness, edge cases, security risks, and duplicated logic. List findings by severity (Critical/Warning/Ni..."
      },
      {
        "title": "Clean Refactor Planner",
        "summary": "Identify how to extract shared helpers and reduce nesting in [CODE] without changing public behavior...."
      },
      {
        "title": "Unit Test Generator",
        "summary": "Write edge-case unit tests covering empty inputs, boundary values, and error paths for [FUNCTION]...."
      }
    ],
    "seoKeywords": [
      "code review refactoring security audit prompts",
      "free ai prompts & agents pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-27-sql-data-analysis-execut",
    "slug": "sql-data-analysis-executive-kpi-summary-prompts",
    "title": "SQL, Data Analysis & Executive KPI Summary Prompts",
    "subtitle": "Manduks CRAFT \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Turn raw CSVs, funnel metrics, and database schemas into clean SQL queries and board-ready insights.",
    "category": "Productivity & SaaS",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$29 Value",
    "priceLabel": "Free ($0)",
    "badge": "Manduks CRAFT",
    "downloadUrl": "/downloads/sql-data-analysis-executive-kpi-summary-prompts.pdf",
    "downloadFilename": "sql-data-analysis-executive-kpi-summary-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Schema-to-SQL Builder",
      "Anomaly & Trend Explainer",
      "Executive Monday Brief"
    ],
    "chapters": [
      {
        "title": "Schema-to-SQL Builder",
        "summary": "Given tables [SCHEMA], write an optimized PostgreSQL query to calculate [METRIC] with proper indexing notes...."
      },
      {
        "title": "Anomaly & Trend Explainer",
        "summary": "Analyze these weekly metrics [DATA]. Highlight the top 3 drivers of change and 2 hypotheses to test...."
      },
      {
        "title": "Executive Monday Brief",
        "summary": "Turn these raw analytics into a 150-word Monday morning Slack update...."
      }
    ],
    "seoKeywords": [
      "sql data analysis executive kpi summary prompts",
      "free productivity & saas pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-28-product-requirements-doc",
    "slug": "product-requirements-document-prd-spec-prompts",
    "title": "Product Requirements Document (PRD) & Spec Prompts",
    "subtitle": "Manduks CRAFT \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Go from messy founder notes to a crisp, developer-ready PRD in 10 minutes.",
    "category": "Productivity & SaaS",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$35 Value",
    "priceLabel": "Free ($0)",
    "badge": "Manduks CRAFT",
    "downloadUrl": "/downloads/product-requirements-document-prd-spec-prompts.pdf",
    "downloadFilename": "product-requirements-document-prd-spec-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "1-Page Feature PRD",
      "Edge-Case Stress Test",
      "Sprint Task Breakdown"
    ],
    "chapters": [
      {
        "title": "1-Page Feature PRD",
        "summary": "Convert [IDEA] into a 1-page PRD: Problem Statement, User Stories, Acceptance Criteria, Out-of-Scope, and Telemetry Events...."
      },
      {
        "title": "Edge-Case Stress Test",
        "summary": "List 10 failure states, permission edge cases, and empty states for [FEATURE]...."
      },
      {
        "title": "Sprint Task Breakdown",
        "summary": "Break this PRD into atomic engineering tasks with clear 'Done' criteria...."
      }
    ],
    "seoKeywords": [
      "product requirements document prd spec prompts",
      "free productivity & saas pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-29-ux-research-user-intervi",
    "slug": "ux-research-user-interview-persona-synthesis-prompts",
    "title": "UX Research, User Interview & Persona Synthesis Prompts",
    "subtitle": "Manduks CRAFT \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Extract actionable product insights from customer call transcripts without bias.",
    "category": "Productivity & SaaS",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$29 Value",
    "priceLabel": "Free ($0)",
    "badge": "Manduks CRAFT",
    "downloadUrl": "/downloads/ux-research-user-interview-persona-synthesis-prompts.pdf",
    "downloadFilename": "ux-research-user-interview-persona-synthesis-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Non-Leading Interview Script",
      "Transcript Theme Clusterer",
      "Jobs-To-Be-Done Card"
    ],
    "chapters": [
      {
        "title": "Non-Leading Interview Script",
        "summary": "Write 8 Mom-Test style discovery questions about [WORKFLOW] that focus on past behavior, not hypotheticals...."
      },
      {
        "title": "Transcript Theme Clusterer",
        "summary": "Group pain points, workarounds, and feature requests from [TRANSCRIPTS] by frequency...."
      },
      {
        "title": "Jobs-To-Be-Done Card",
        "summary": "Synthesize findings into When [SITUATION], I want to [MOTIVATION], so I can [OUTCOME]...."
      }
    ],
    "seoKeywords": [
      "ux research user interview persona synthesis prompts",
      "free productivity & saas pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-30-meeting-notes-to-action-",
    "slug": "meeting-notes-to-action-item-ticket-prompts",
    "title": "Meeting Notes to Action-Item & Ticket Prompts",
    "subtitle": "Manduks CRAFT \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Turn 45-minute call transcripts into assigned owners, deadlines, and clean project tickets.",
    "category": "Productivity & SaaS",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$25 Value",
    "priceLabel": "Free ($0)",
    "badge": "Manduks CRAFT",
    "downloadUrl": "/downloads/meeting-notes-to-action-item-ticket-prompts.pdf",
    "downloadFilename": "meeting-notes-to-action-item-ticket-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Action & Decision Extractor",
      "Client Recap Email",
      "Issue Ticket Formatter"
    ],
    "chapters": [
      {
        "title": "Action & Decision Extractor",
        "summary": "Extract Decisions Made, Action Items (Owner + Due Date), and Open Questions from [TRANSCRIPT]...."
      },
      {
        "title": "Client Recap Email",
        "summary": "Convert the notes into a crisp 5-bullet client follow-up email...."
      },
      {
        "title": "Issue Ticket Formatter",
        "summary": "Format each technical action item as a clean GitHub/Linear issue...."
      }
    ],
    "seoKeywords": [
      "meeting notes to action item ticket prompts",
      "free productivity & saas pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-31-competitor-teardown-mark",
    "slug": "competitor-teardown-market-positioning-prompts",
    "title": "Competitor Teardown & Market Positioning Prompts",
    "subtitle": "Manduks CRAFT \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Benchmark competitors' pricing, messaging, and feature gaps systematically.",
    "category": "Productivity & SaaS",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$29 Value",
    "priceLabel": "Free ($0)",
    "badge": "Manduks CRAFT",
    "downloadUrl": "/downloads/competitor-teardown-market-positioning-prompts.pdf",
    "downloadFilename": "competitor-teardown-market-positioning-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Messaging & Offer Matrix",
      "Differentiation Wedge Finder",
      "Battlecard Summary"
    ],
    "chapters": [
      {
        "title": "Messaging & Offer Matrix",
        "summary": "Compare [COMPETITOR A], [COMPETITOR B], and [OUR BRAND] across Target Buyer, Core Promise, Pricing Anchor, and Weaknesses...."
      },
      {
        "title": "Differentiation Wedge Finder",
        "summary": "Identify 3 underserved customer segments or positioning angles competitors ignore...."
      },
      {
        "title": "Battlecard Summary",
        "summary": "Create a 1-page sales battlecard for handling '[COMPETITOR] is cheaper/bigger' objections...."
      }
    ],
    "seoKeywords": [
      "competitor teardown market positioning prompts",
      "free productivity & saas pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-32-financial-modeling-saas-",
    "slug": "financial-modeling-saas-unit-economics-prompts",
    "title": "Financial Modeling & SaaS Unit Economics Prompts",
    "subtitle": "Manduks CRAFT \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Model CAC, LTV, payback period, and sprint ROI with clear assumptions.",
    "category": "Productivity & SaaS",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$29 Value",
    "priceLabel": "Free ($0)",
    "badge": "Manduks CRAFT",
    "downloadUrl": "/downloads/financial-modeling-saas-unit-economics-prompts.pdf",
    "downloadFilename": "financial-modeling-saas-unit-economics-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Unit Economics Calculator",
      "Pricing Tier Margin Check",
      "Runway Scenario Planner"
    ],
    "chapters": [
      {
        "title": "Unit Economics Calculator",
        "summary": "Given [ARPU], [GROSS MARGIN], [CHURN], and [CAC], compute LTV, LTV:CAC, and payback months with sensitivity notes...."
      },
      {
        "title": "Pricing Tier Margin Check",
        "summary": "Evaluate whether [PRICING MODEL] scales profitably at 100, 1,000, and 10,000 users...."
      },
      {
        "title": "Runway Scenario Planner",
        "summary": "Outline Conservative, Base, and Growth 12-month cash scenarios...."
      }
    ],
    "seoKeywords": [
      "financial modeling saas unit economics prompts",
      "free productivity & saas pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-33-technical-documentation-",
    "slug": "technical-documentation-api-readme-prompts",
    "title": "Technical Documentation & API README Prompts",
    "subtitle": "Manduks CRAFT \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Write clear quickstarts, environment setup guides, and API examples developers love.",
    "category": "AI Prompts & Agents",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$25 Value",
    "priceLabel": "Free ($0)",
    "badge": "Manduks CRAFT",
    "downloadUrl": "/downloads/technical-documentation-api-readme-prompts.pdf",
    "downloadFilename": "technical-documentation-api-readme-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "5-Minute Quickstart README",
      "API Endpoint Reference",
      "Changelog Release Note"
    ],
    "chapters": [
      {
        "title": "5-Minute Quickstart README",
        "summary": "Write a README for [REPO] with: What it does, Prerequisites, 3-step Local Setup, Env Vars table, and Troubleshooting...."
      },
      {
        "title": "API Endpoint Reference",
        "summary": "Document [ENDPOINT] with request headers, payload schema, curl example, and error codes...."
      },
      {
        "title": "Changelog Release Note",
        "summary": "Turn these commit messages into a user-friendly release note...."
      }
    ],
    "seoKeywords": [
      "technical documentation api readme prompts",
      "free ai prompts & agents pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-34-sop-standard-operating-p",
    "slug": "sop-standard-operating-procedure-generator-prompts",
    "title": "SOP & Standard Operating Procedure Generator Prompts",
    "subtitle": "Manduks CRAFT \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Document repeatable team workflows so delegation happens without constant Slack interruptions.",
    "category": "Productivity & SaaS",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$25 Value",
    "priceLabel": "Free ($0)",
    "badge": "Manduks CRAFT",
    "downloadUrl": "/downloads/sop-standard-operating-procedure-generator-prompts.pdf",
    "downloadFilename": "sop-standard-operating-procedure-generator-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Step-by-Step SOP Builder",
      "Onboarding Day-1 Guide",
      "QA Gate Checklist"
    ],
    "chapters": [
      {
        "title": "Step-by-Step SOP Builder",
        "summary": "Turn this rough process [NOTES] into an SOP with: Purpose, Tools Needed, Numbered Steps, QA Checklist, and Escalation Rule...."
      },
      {
        "title": "Onboarding Day-1 Guide",
        "summary": "Create a Day-1 checklist for a new [ROLE] joining a remote team...."
      },
      {
        "title": "QA Gate Checklist",
        "summary": "Write a 10-point pre-launch verification checklist for [WORKFLOW]...."
      }
    ],
    "seoKeywords": [
      "sop standard operating procedure generator prompts",
      "free productivity & saas pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-35-recruitment-job-spec-tec",
    "slug": "recruitment-job-spec-technical-screening-prompts",
    "title": "Recruitment, Job Spec & Technical Screening Prompts",
    "subtitle": "Manduks CRAFT \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Attract A-players with transparent role specs and practical work-sample assessments.",
    "category": "Productivity & SaaS",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$25 Value",
    "priceLabel": "Free ($0)",
    "badge": "Manduks CRAFT",
    "downloadUrl": "/downloads/recruitment-job-spec-technical-screening-prompts.pdf",
    "downloadFilename": "recruitment-job-spec-technical-screening-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Outcome-Based Job Post",
      "Practical Take-Home Task",
      "Structured Interview Scorecard"
    ],
    "chapters": [
      {
        "title": "Outcome-Based Job Post",
        "summary": "Write a job description for [ROLE] focused on 30/60/90-day outcomes rather than a 20-bullet wishlist...."
      },
      {
        "title": "Practical Take-Home Task",
        "summary": "Design a 60-minute paid work-sample task that mirrors real daily work...."
      },
      {
        "title": "Structured Interview Scorecard",
        "summary": "Create 5 behavioral & technical questions with 'Strong vs. Weak Answer' rubrics...."
      }
    ],
    "seoKeywords": [
      "recruitment job spec technical screening prompts",
      "free productivity & saas pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-36-contract-clause-scope-of",
    "slug": "contract-clause-scope-of-work-review-prompts",
    "title": "Contract Clause & Scope-of-Work Review Prompts",
    "subtitle": "Manduks CRAFT \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Spot scope creep, unclear IP terms, and missing milestone definitions before signing.",
    "category": "Productivity & SaaS",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$29 Value",
    "priceLabel": "Free ($0)",
    "badge": "Manduks CRAFT",
    "downloadUrl": "/downloads/contract-clause-scope-of-work-review-prompts.pdf",
    "downloadFilename": "contract-clause-scope-of-work-review-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Scope Clarity Auditor",
      "IP & Handover Checklist",
      "Plain-English Summary"
    ],
    "chapters": [
      {
        "title": "Scope Clarity Auditor",
        "summary": "Review this SOW [TEXT] and flag vague deliverables, missing acceptance criteria, or unlimited revision traps...."
      },
      {
        "title": "IP & Handover Checklist",
        "summary": "Verify that code ownership, credentials, and NDA terms are explicitly stated...."
      },
      {
        "title": "Plain-English Summary",
        "summary": "Summarize key obligations, payment milestones, and termination terms in 5 bullets...."
      }
    ],
    "seoKeywords": [
      "contract clause scope of work review prompts",
      "free productivity & saas pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-37-rapid-mvp-wireframe-comp",
    "slug": "rapid-mvp-wireframe-component-spec-prompts",
    "title": "Rapid MVP Wireframe & Component Spec Prompts",
    "subtitle": "Manduks CRAFT \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Translate startup ideas into clean component trees, data models, and responsive layouts.",
    "category": "AI Prompts & Agents",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$29 Value",
    "priceLabel": "Free ($0)",
    "badge": "Manduks CRAFT",
    "downloadUrl": "/downloads/rapid-mvp-wireframe-component-spec-prompts.pdf",
    "downloadFilename": "rapid-mvp-wireframe-component-spec-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Screen & Component Tree",
      "Relational Schema Starter",
      "Accessibility Audit Prompt"
    ],
    "chapters": [
      {
        "title": "Screen & Component Tree",
        "summary": "Design the component hierarchy, state requirements, and empty/error states for [APP SCREEN]...."
      },
      {
        "title": "Relational Schema Starter",
        "summary": "Propose a clean PostgreSQL/Supabase schema with foreign keys and RLS policies for [MVP]...."
      },
      {
        "title": "Accessibility Audit Prompt",
        "summary": "Check this UI spec for keyboard navigation, contrast, and ARIA label requirements...."
      }
    ],
    "seoKeywords": [
      "rapid mvp wireframe component spec prompts",
      "free ai prompts & agents pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-38-bug-triage-root-cause-in",
    "slug": "bug-triage-root-cause-incident-postmortem-prompts",
    "title": "Bug Triage, Root-Cause & Incident Postmortem Prompts",
    "subtitle": "Manduks CRAFT \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Diagnose production issues faster and write blameless postmortems that prevent repeats.",
    "category": "AI Prompts & Agents",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$25 Value",
    "priceLabel": "Free ($0)",
    "badge": "Manduks CRAFT",
    "downloadUrl": "/downloads/bug-triage-root-cause-incident-postmortem-prompts.pdf",
    "downloadFilename": "bug-triage-root-cause-incident-postmortem-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "5-Whys Root Cause Analyzer",
      "Status Page Update",
      "Blameless Postmortem"
    ],
    "chapters": [
      {
        "title": "5-Whys Root Cause Analyzer",
        "summary": "Analyze this error log and timeline [LOGS] to identify the root cause and 2 contributing factors...."
      },
      {
        "title": "Status Page Update",
        "summary": "Write a transparent, calm customer incident update (Investigating / Identified / Resolved)...."
      },
      {
        "title": "Blameless Postmortem",
        "summary": "Draft a postmortem with Impact, Timeline, Root Cause, and Actionable Safeguards...."
      }
    ],
    "seoKeywords": [
      "bug triage root cause incident postmortem prompts",
      "free ai prompts & agents pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-39-weekly-founder-sprint-pl",
    "slug": "weekly-founder-sprint-planning-okr-prompts",
    "title": "Weekly Founder Sprint Planning & OKR Prompts",
    "subtitle": "Manduks CRAFT \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Keep small teams focused on high-leverage shipping instead of busywork.",
    "category": "Productivity & SaaS",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$25 Value",
    "priceLabel": "Free ($0)",
    "badge": "Manduks CRAFT",
    "downloadUrl": "/downloads/weekly-founder-sprint-planning-okr-prompts.pdf",
    "downloadFilename": "weekly-founder-sprint-planning-okr-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Monday Sprint Prioritizer",
      "Quarterly OKR Sharpener",
      "Friday Retro Prompt"
    ],
    "chapters": [
      {
        "title": "Monday Sprint Prioritizer",
        "summary": "Rank these 12 backlog tasks [TASKS] by Revenue Impact vs. Effort and pick the top 3 for this week...."
      },
      {
        "title": "Quarterly OKR Sharpener",
        "summary": "Turn [GOAL] into 1 Objective and 3 measurable Key Results with weekly leading indicators...."
      },
      {
        "title": "Friday Retro Prompt",
        "summary": "Summarize Shipped, Blocked, and Next Week's Focus in 100 words...."
      }
    ],
    "seoKeywords": [
      "weekly founder sprint planning okr prompts",
      "free productivity & saas pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-40-multi-language-localizat",
    "slug": "multi-language-localization-eu-market-prompts",
    "title": "Multi-Language Localization & EU Market Prompts",
    "subtitle": "Manduks CRAFT \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Adapt English copy naturally for Ireland, Netherlands, Estonia, and DACH buyers without robotic translation.",
    "category": "SEO & Content",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$29 Value",
    "priceLabel": "Free ($0)",
    "badge": "Manduks CRAFT",
    "downloadUrl": "/downloads/multi-language-localization-eu-market-prompts.pdf",
    "downloadFilename": "multi-language-localization-eu-market-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Cultural & Tone Localizer",
      "Local Trust Signal Checker",
      "Hreflang & URL Planner"
    ],
    "chapters": [
      {
        "title": "Cultural & Tone Localizer",
        "summary": "Adapt this English landing page [COPY] for [COUNTRY] B2B buyers, adjusting idioms, currency, and formality...."
      },
      {
        "title": "Local Trust Signal Checker",
        "summary": "Suggest region-specific trust cues (GDPR, SEPA, local timezones, compliance) for [MARKET]...."
      },
      {
        "title": "Hreflang & URL Planner",
        "summary": "Outline clean URL and canonical rules for multi-region English vs. localized pages...."
      }
    ],
    "seoKeywords": [
      "multi language localization eu market prompts",
      "free seo & content pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-41-studio-e-commerce-produc",
    "slug": "studio-e-commerce-product-photography-prompts",
    "title": "Studio E-Commerce Product Photography Prompts",
    "subtitle": "PromptBase Trending \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Generate crisp, studio-lit product shots on minimalist plinths and natural surfaces for Shopify and Amazon.",
    "category": "Image & Design Prompts",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 3 KB",
    "valueAnchor": "$39 Value",
    "priceLabel": "Free ($0)",
    "badge": "PromptBase Trending",
    "downloadUrl": "/downloads/studio-e-commerce-product-photography-prompts.pdf",
    "downloadFilename": "studio-e-commerce-product-photography-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Minimalist Studio Hero Shot",
      "Lifestyle Flatlay Scene",
      "Splash & Action Detail"
    ],
    "chapters": [
      {
        "title": "Minimalist Studio Hero Shot",
        "summary": "[PRODUCT] centered on a matte travertine stone plinth, soft diffused north-window lighting, subtle natural shadow, 85mm lens, f/2...."
      },
      {
        "title": "Lifestyle Flatlay Scene",
        "summary": "Overhead flatlay of [PRODUCT] surrounded by [PROPS] on warm linen, crisp natural morning light, high-end brand lookbook...."
      },
      {
        "title": "Splash & Action Detail",
        "summary": "Dynamic macro shot of [PRODUCT] with crisp water droplets / texture detail, studio rim lighting, sharp focus...."
      }
    ],
    "seoKeywords": [
      "studio e commerce product photography prompts",
      "free image & design prompts pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-42-3d-saas-hero-illustratio",
    "slug": "3d-saas-hero-illustration-glassmorphism-prompts",
    "title": "3D SaaS Hero Illustration & Glassmorphism Prompts",
    "subtitle": "PromptBase Trending \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Create sleek 3D frosted glass UI cards, isometric nodes, and navy/cobalt tech visuals for SaaS hero sections.",
    "category": "Image & Design Prompts",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 3 KB",
    "valueAnchor": "$35 Value",
    "priceLabel": "Free ($0)",
    "badge": "PromptBase Trending",
    "downloadUrl": "/downloads/3d-saas-hero-illustration-glassmorphism-prompts.pdf",
    "downloadFilename": "3d-saas-hero-illustration-glassmorphism-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "3D Floating UI Mockup",
      "Isometric Workflow Nodes",
      "Abstract Data Monolith"
    ],
    "chapters": [
      {
        "title": "3D Floating UI Mockup",
        "summary": "Sleek 3D floating frosted glassmorphic dashboard card on deep navy #05092b background, electric cobalt #2563eb rim lighting, minim..."
      },
      {
        "title": "Isometric Workflow Nodes",
        "summary": "Clean 3D isometric automation pipeline nodes connected by glowing blue data lines, matte dark slate backdrop...."
      },
      {
        "title": "Abstract Data Monolith",
        "summary": "Architectural 3D obsidian and cobalt glass monolith with subtle volumetric light, ultra-clean SaaS hero visual...."
      }
    ],
    "seoKeywords": [
      "3d saas hero illustration glassmorphism prompts",
      "free image & design prompts pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-43-minimalist-brand-identit",
    "slug": "minimalist-brand-identity-logo-concept-prompts",
    "title": "Minimalist Brand Identity & Logo Concept Prompts",
    "subtitle": "PromptBase Trending \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Explore geometric brand marks, monograms, and modern tech wordmark concepts in seconds.",
    "category": "Image & Design Prompts",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$29 Value",
    "priceLabel": "Free ($0)",
    "badge": "PromptBase Trending",
    "downloadUrl": "/downloads/minimalist-brand-identity-logo-concept-prompts.pdf",
    "downloadFilename": "minimalist-brand-identity-logo-concept-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Geometric Monogram Mark",
      "Negative-Space Icon",
      "Brand Guidelines Moodboard"
    ],
    "chapters": [
      {
        "title": "Geometric Monogram Mark",
        "summary": "Minimalist vector-style geometric monogram logo combining [LETTERS], sharp grid proportions, flat navy on pure white, Swiss design..."
      },
      {
        "title": "Negative-Space Icon",
        "summary": "Clever negative-space emblem representing [CONCEPT], clean 2-color palette, scalable app icon...."
      },
      {
        "title": "Brand Guidelines Moodboard",
        "summary": "Cohesive brand identity presentation showing logo, typography hierarchy, and color swatches...."
      }
    ],
    "seoKeywords": [
      "minimalist brand identity logo concept prompts",
      "free image & design prompts pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-44-ugc-creator-style-lifest",
    "slug": "ugc-creator-style-lifestyle-ad-scene-prompts",
    "title": "UGC Creator-Style Lifestyle Ad Scene Prompts",
    "subtitle": "PromptBase Trending \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Generate authentic, relatable lifestyle scenes for Meta and TikTok creative testing.",
    "category": "Image & Design Prompts",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$29 Value",
    "priceLabel": "Free ($0)",
    "badge": "PromptBase Trending",
    "downloadUrl": "/downloads/ugc-creator-style-lifestyle-ad-scene-prompts.pdf",
    "downloadFilename": "ugc-creator-style-lifestyle-ad-scene-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Morning Routine Authentic Frame",
      "Unboxing & First Impression",
      "Before/After Split Concept"
    ],
    "chapters": [
      {
        "title": "Morning Routine Authentic Frame",
        "summary": "Natural smartphone-style candid photo of a founder/creator using [PRODUCT] at a sunlit wooden desk, warm authentic tones, shallow ..."
      },
      {
        "title": "Unboxing & First Impression",
        "summary": "First-person POV hands unboxing [PACKAGE] on a clean table, natural daylight, authentic creator feel...."
      },
      {
        "title": "Before/After Split Concept",
        "summary": "Clean side-by-side comparison visual highlighting clutter vs. organized workflow...."
      }
    ],
    "seoKeywords": [
      "ugc creator style lifestyle ad scene prompts",
      "free image & design prompts pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-45-high-ctr-youtube-blog-fe",
    "slug": "high-ctr-youtube-blog-featured-thumbnail-prompts",
    "title": "High-CTR YouTube & Blog Featured Thumbnail Prompts",
    "subtitle": "PromptBase Trending \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Design bold, high-contrast 16:9 focal visuals that stay readable even at mobile thumbnail size.",
    "category": "Image & Design Prompts",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$29 Value",
    "priceLabel": "Free ($0)",
    "badge": "PromptBase Trending",
    "downloadUrl": "/downloads/high-ctr-youtube-blog-featured-thumbnail-prompts.pdf",
    "downloadFilename": "high-ctr-youtube-blog-featured-thumbnail-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "High-Contrast Focal Object",
      "Curiosity Visual Metaphor",
      "Clean Editorial Blog Header"
    ],
    "chapters": [
      {
        "title": "High-Contrast Focal Object",
        "summary": "Dramatic studio shot of [SUBJECT] on the right third with clean dark negative space on the left for bold typography, rim light, 16..."
      },
      {
        "title": "Curiosity Visual Metaphor",
        "summary": "Minimalist visual metaphor for [CONCEPT], bold two-tone color contrast, crisp silhouette...."
      },
      {
        "title": "Clean Editorial Blog Header",
        "summary": "Modern geometric editorial illustration for [ARTICLE TOPIC], cool slate and cobalt palette, 16:9...."
      }
    ],
    "seoKeywords": [
      "high ctr youtube blog featured thumbnail prompts",
      "free image & design prompts pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-46-luxury-packaging-cosmeti",
    "slug": "luxury-packaging-cosmetics-mockup-prompts",
    "title": "Luxury Packaging & Cosmetics Mockup Prompts",
    "subtitle": "PromptBase Trending \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Showcase skincare bottles, boxes, and DTC packaging in editorial studio environments.",
    "category": "Image & Design Prompts",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$35 Value",
    "priceLabel": "Free ($0)",
    "badge": "PromptBase Trending",
    "downloadUrl": "/downloads/luxury-packaging-cosmetics-mockup-prompts.pdf",
    "downloadFilename": "luxury-packaging-cosmetics-mockup-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Frosted Glass Bottle Studio",
      "Embossed Box Presentation",
      "Botanical Ingredient Accent"
    ],
    "chapters": [
      {
        "title": "Frosted Glass Bottle Studio",
        "summary": "Minimalist frosted glass [PRODUCT] bottle with matte black cap on brushed aluminum surface, soft architectural shadows, luxury edi..."
      },
      {
        "title": "Embossed Box Presentation",
        "summary": "Matte textured packaging box at 3/4 angle with subtle foil detail, clean neutral background...."
      },
      {
        "title": "Botanical Ingredient Accent",
        "summary": "Product bottle paired with fresh natural [INGREDIENT] on wet slate, crisp macro lighting...."
      }
    ],
    "seoKeywords": [
      "luxury packaging cosmetics mockup prompts",
      "free image & design prompts pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-47-isometric-tech-cloud-arc",
    "slug": "isometric-tech-cloud-architecture-diagram-prompts",
    "title": "Isometric Tech & Cloud Architecture Diagram Prompts",
    "subtitle": "PromptBase Trending \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Visualize APIs, AI agents, and cloud pipelines cleanly for pitch decks and documentation.",
    "category": "Image & Design Prompts",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$29 Value",
    "priceLabel": "Free ($0)",
    "badge": "PromptBase Trending",
    "downloadUrl": "/downloads/isometric-tech-cloud-architecture-diagram-prompts.pdf",
    "downloadFilename": "isometric-tech-cloud-architecture-diagram-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Cloud Stack Isometric",
      "AI Agent Routing Visual",
      "Security Shield Vault"
    ],
    "chapters": [
      {
        "title": "Cloud Stack Isometric",
        "summary": "Clean isometric illustration of connected cloud servers, database cylinders, and API gateways, crisp flat-3D vector style, cobalt ..."
      },
      {
        "title": "AI Agent Routing Visual",
        "summary": "Minimalist diagram-inspired 3D illustration showing an AI core routing signals to CRM, email, and analytics nodes...."
      },
      {
        "title": "Security Shield Vault",
        "summary": "Translucent 3D geometric shield protecting glowing data blocks, clean white/slate background...."
      }
    ],
    "seoKeywords": [
      "isometric tech cloud architecture diagram prompts",
      "free image & design prompts pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-48-editorial-fashion-appare",
    "slug": "editorial-fashion-apparel-lookbook-prompts",
    "title": "Editorial Fashion & Apparel Lookbook Prompts",
    "subtitle": "PromptBase Trending \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Create cohesive lookbook imagery and fabric detail shots for DTC apparel brands.",
    "category": "Image & Design Prompts",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$29 Value",
    "priceLabel": "Free ($0)",
    "badge": "PromptBase Trending",
    "downloadUrl": "/downloads/editorial-fashion-apparel-lookbook-prompts.pdf",
    "downloadFilename": "editorial-fashion-apparel-lookbook-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Minimalist Studio Lookbook",
      "Fabric Texture Close-Up",
      "Urban Streetwear Frame"
    ],
    "chapters": [
      {
        "title": "Minimalist Studio Lookbook",
        "summary": "Full-body editorial shot of [GARMENT] in a clean concrete studio, soft diffused lighting, neutral tones, 50mm lens...."
      },
      {
        "title": "Fabric Texture Close-Up",
        "summary": "Macro detail shot highlighting the weave, stitching, and drape of [FABRIC], natural side lighting...."
      },
      {
        "title": "Urban Streetwear Frame",
        "summary": "Candid architectural street portrait featuring [APPAREL], overcast soft light, muted color grade...."
      }
    ],
    "seoKeywords": [
      "editorial fashion apparel lookbook prompts",
      "free image & design prompts pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-49-real-estate-architectura",
    "slug": "real-estate-architectural-interior-visualization-prompts",
    "title": "Real Estate & Architectural Interior Visualization Prompts",
    "subtitle": "PromptBase Trending \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Stage modern interiors, coworking spaces, and architectural exteriors with natural light.",
    "category": "Image & Design Prompts",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$29 Value",
    "priceLabel": "Free ($0)",
    "badge": "PromptBase Trending",
    "downloadUrl": "/downloads/real-estate-architectural-interior-visualization-prompts.pdf",
    "downloadFilename": "real-estate-architectural-interior-visualization-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Scandinavian Living Space",
      "Modern SaaS Office Lounge",
      "Twilight Exterior Shot"
    ],
    "chapters": [
      {
        "title": "Scandinavian Living Space",
        "summary": "Sunlit Scandinavian minimalist living room with oak floors, floor-to-ceiling windows, architectural digest photography, 24mm lens...."
      },
      {
        "title": "Modern SaaS Office Lounge",
        "summary": "Clean contemporary European tech office with acoustic wood slats, glass meeting room, warm ambient light...."
      },
      {
        "title": "Twilight Exterior Shot",
        "summary": "Modern architectural facade at blue hour with warm interior glow, crisp symmetry...."
      }
    ],
    "seoKeywords": [
      "real estate architectural interior visualization prompts",
      "free image & design prompts pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-50-programmatic-seo-topic-c",
    "slug": "programmatic-seo-topic-cluster-generator-prompts",
    "title": "Programmatic SEO & Topic Cluster Generator Prompts",
    "subtitle": "PromptBase Trending \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Build high-intent topic clusters and comparison page blueprints that capture bottom-of-funnel search.",
    "category": "SEO & Content",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$35 Value",
    "priceLabel": "Free ($0)",
    "badge": "PromptBase Trending",
    "downloadUrl": "/downloads/programmatic-seo-topic-cluster-generator-prompts.pdf",
    "downloadFilename": "programmatic-seo-topic-cluster-generator-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Bottom-of-Funnel Keyword Map",
      "Pillar & Spoke Cluster Plan",
      "Programmatic Page Template"
    ],
    "chapters": [
      {
        "title": "Bottom-of-Funnel Keyword Map",
        "summary": "Generate 20 commercial-intent comparison, alternative, and 'best [CATEGORY] for [USE CASE]' keywords for [NICHE]...."
      },
      {
        "title": "Pillar & Spoke Cluster Plan",
        "summary": "Design 1 pillar guide and 8 supporting spoke articles with internal linking anchor text...."
      },
      {
        "title": "Programmatic Page Template",
        "summary": "Create a structured page template with dynamic H1, comparison table, and unique local/use-case insights...."
      }
    ],
    "seoKeywords": [
      "programmatic seo topic cluster generator prompts",
      "free seo & content pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-51-technical-seo-json-ld-sc",
    "slug": "technical-seo-json-ld-schema-audit-prompts",
    "title": "Technical SEO & JSON-LD Schema Audit Prompts",
    "subtitle": "PromptBase Trending \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Generate valid Organization, Product, FAQPage, and DigitalDocument JSON-LD schema in seconds.",
    "category": "SEO & Content",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$35 Value",
    "priceLabel": "Free ($0)",
    "badge": "PromptBase Trending",
    "downloadUrl": "/downloads/technical-seo-json-ld-schema-audit-prompts.pdf",
    "downloadFilename": "technical-seo-json-ld-schema-audit-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "JSON-LD Schema Generator",
      "Crawl & Canonical Auditor",
      "Meta Title & Description Optimizer"
    ],
    "chapters": [
      {
        "title": "JSON-LD Schema Generator",
        "summary": "Generate valid Schema.org JSON-LD for [PAGE TYPE] with [FIELDS], ensuring zero syntax errors or deprecated properties...."
      },
      {
        "title": "Crawl & Canonical Auditor",
        "summary": "Audit these URL patterns [URLS] for trailing-slash consistency, duplicate content, and canonical self-referencing...."
      },
      {
        "title": "Meta Title & Description Optimizer",
        "summary": "Write 5 CTR-optimized title tags (under 60 chars) and meta descriptions (under 155 chars) for [KEYWORD]...."
      }
    ],
    "seoKeywords": [
      "technical seo json ld schema audit prompts",
      "free seo & content pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-52-e-commerce-category-page",
    "slug": "e-commerce-category-page-collection-seo-prompts",
    "title": "E-Commerce Category Page & Collection SEO Prompts",
    "subtitle": "PromptBase Trending \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Write helpful, rankable collection page copy that drives organic traffic without pushing products down.",
    "category": "SEO & Content",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$29 Value",
    "priceLabel": "Free ($0)",
    "badge": "PromptBase Trending",
    "downloadUrl": "/downloads/e-commerce-category-page-collection-seo-prompts.pdf",
    "downloadFilename": "e-commerce-category-page-collection-seo-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Above & Below Grid Copy",
      "Filter Facet Indexation Rules",
      "Collection FAQ Schema"
    ],
    "chapters": [
      {
        "title": "Above & Below Grid Copy",
        "summary": "Write a 35-word intro above the product grid and a 250-word buying guide below the grid for [COLLECTION]...."
      },
      {
        "title": "Filter Facet Indexation Rules",
        "summary": "Recommend which filter parameters should be canonicalized vs. indexed for [STORE]...."
      },
      {
        "title": "Collection FAQ Schema",
        "summary": "Draft 4 buyer-focused FAQs for [CATEGORY] ready for FAQPage schema...."
      }
    ],
    "seoKeywords": [
      "e commerce category page collection seo prompts",
      "free seo & content pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-53-local-seo-google-busines",
    "slug": "local-seo-google-business-profile-optimization-prompts",
    "title": "Local SEO & Google Business Profile Optimization Prompts",
    "subtitle": "PromptBase Trending \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Rank local service businesses across Dublin, Amsterdam, Tallinn, and regional hubs.",
    "category": "SEO & Content",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$25 Value",
    "priceLabel": "Free ($0)",
    "badge": "PromptBase Trending",
    "downloadUrl": "/downloads/local-seo-google-business-profile-optimization-prompts.pdf",
    "downloadFilename": "local-seo-google-business-profile-optimization-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "GBP Service & Description Pack",
      "Local Landing Page Outline",
      "Review Response Templates"
    ],
    "chapters": [
      {
        "title": "GBP Service & Description Pack",
        "summary": "Write a keyword-rich 750-character Google Business Profile description and 6 service entries for [BUSINESS] in [CITY]...."
      },
      {
        "title": "Local Landing Page Outline",
        "summary": "Structure a city-specific landing page with local proof, map/timezone cues, and zero doorway-page fluff...."
      },
      {
        "title": "Review Response Templates",
        "summary": "Write 5 natural owner replies to 5-star and 3-star reviews mentioning services and location...."
      }
    ],
    "seoKeywords": [
      "local seo google business profile optimization prompts",
      "free seo & content pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-54-ai-search-geo-perplexity",
    "slug": "ai-search-geo-perplexity-chatgpt-citation-prompts",
    "title": "AI Search (GEO) & Perplexity/ChatGPT Citation Prompts",
    "subtitle": "PromptBase Trending \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Optimize your brand pages so AI answer engines (ChatGPT, Perplexity, Google AI Overview) cite you accurately.",
    "category": "SEO & Content",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 3 KB",
    "valueAnchor": "$39 Value",
    "priceLabel": "Free ($0)",
    "badge": "PromptBase Trending",
    "downloadUrl": "/downloads/ai-search-geo-perplexity-chatgpt-citation-prompts.pdf",
    "downloadFilename": "ai-search-geo-perplexity-chatgpt-citation-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Entity & Definition Clarity",
      "Verifiable Proof Table",
      "Citation Gap Check"
    ],
    "chapters": [
      {
        "title": "Entity & Definition Clarity",
        "summary": "Rewrite this section so the brand name, category, pricing, and location are stated in crisp, extractable subject-verb-object sente..."
      },
      {
        "title": "Verifiable Proof Table",
        "summary": "Format key product specs and turnaround benchmarks into a clean markdown/HTML table AI crawlers parse easily...."
      },
      {
        "title": "Citation Gap Check",
        "summary": "Identify 5 questions buyers ask AI engines about [NICHE] that our site currently fails to answer directly...."
      }
    ],
    "seoKeywords": [
      "ai search geo perplexity chatgpt citation prompts",
      "free seo & content pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-55-conversion-focused-shopi",
    "slug": "conversion-focused-shopify-woocommerce-audit-prompts",
    "title": "Conversion-Focused Shopify & WooCommerce Audit Prompts",
    "subtitle": "PromptBase Trending \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Run a structured CRO teardown on product pages, cart drawers, and mobile checkout.",
    "category": "E-Commerce & Ads",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$35 Value",
    "priceLabel": "Free ($0)",
    "badge": "PromptBase Trending",
    "downloadUrl": "/downloads/conversion-focused-shopify-woocommerce-audit-prompts.pdf",
    "downloadFilename": "conversion-focused-shopify-woocommerce-audit-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Product Page Friction Audit",
      "Cart Drawer Upsell Logic",
      "Mobile Checkout Speed Check"
    ],
    "chapters": [
      {
        "title": "Product Page Friction Audit",
        "summary": "Evaluate [URL/COPY] for missing size/shipping clarity, weak CTA contrast, and trust badge placement...."
      },
      {
        "title": "Cart Drawer Upsell Logic",
        "summary": "Suggest 3 non-intrusive cross-sell triggers and free-shipping progress bar copy...."
      },
      {
        "title": "Mobile Checkout Speed Check",
        "summary": "List the top 5 script/image culprits slowing mobile LCP and how to defer them...."
      }
    ],
    "seoKeywords": [
      "conversion focused shopify woocommerce audit prompts",
      "free e-commerce & ads pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-56-paid-search-google-ads-r",
    "slug": "paid-search-google-ads-rsa-negative-keyword-prompts",
    "title": "Paid Search (Google Ads) RSA & Negative Keyword Prompts",
    "subtitle": "PromptBase Trending \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Launch tightly themed Google Ads Responsive Search Ads with high Quality Score and zero wasted spend.",
    "category": "E-Commerce & Ads",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$29 Value",
    "priceLabel": "Free ($0)",
    "badge": "PromptBase Trending",
    "downloadUrl": "/downloads/paid-search-google-ads-rsa-negative-keyword-prompts.pdf",
    "downloadFilename": "paid-search-google-ads-rsa-negative-keyword-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "15 RSA Headlines + 4 Descriptions",
      "Negative Keyword Starter List",
      "Ad Extension Sitelines"
    ],
    "chapters": [
      {
        "title": "15 RSA Headlines + 4 Descriptions",
        "summary": "Generate 15 Google Ads headlines (max 30 chars each) and 4 descriptions (max 90 chars each) for [SERVICE/PRODUCT]...."
      },
      {
        "title": "Negative Keyword Starter List",
        "summary": "List 40 negative keywords to exclude job seekers, freebie hunters, and DIY queries for [OFFER]...."
      },
      {
        "title": "Ad Extension Sitelines",
        "summary": "Write 4 sitelink titles + descriptions highlighting pricing, turnaround, guarantee, and free audit...."
      }
    ],
    "seoKeywords": [
      "paid search google ads rsa negative keyword prompts",
      "free e-commerce & ads pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-57-influencer-affiliate-out",
    "slug": "influencer-affiliate-outreach-pitch-prompts",
    "title": "Influencer & Affiliate Outreach Pitch Prompts",
    "subtitle": "PromptBase Trending \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Recruit micro-creators and newsletter affiliates with clear, win-win partnership offers.",
    "category": "Social & Viral Growth",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$25 Value",
    "priceLabel": "Free ($0)",
    "badge": "PromptBase Trending",
    "downloadUrl": "/downloads/influencer-affiliate-outreach-pitch-prompts.pdf",
    "downloadFilename": "influencer-affiliate-outreach-pitch-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Creator DM & Email Pitch",
      "Creative Brief 1-Pager",
      "Affiliate Activation Sequence"
    ],
    "chapters": [
      {
        "title": "Creator DM & Email Pitch",
        "summary": "Write a 70-word creator outreach message complimenting a specific post and proposing a gifted + commission collaboration...."
      },
      {
        "title": "Creative Brief 1-Pager",
        "summary": "Outline talking points, dos/don'ts, and deliverables for a creator UGC sprint...."
      },
      {
        "title": "Affiliate Activation Sequence",
        "summary": "Draft 3 onboarding emails giving affiliates swipe copy and top-converting angles...."
      }
    ],
    "seoKeywords": [
      "influencer affiliate outreach pitch prompts",
      "free social & viral growth pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-58-app-store-saas-directory",
    "slug": "app-store-saas-directory-listing-optimization-prompts",
    "title": "App Store & SaaS Directory Listing Optimization Prompts",
    "subtitle": "PromptBase Trending \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Stand out on G2, Capterra, Shopify App Store, and Chrome Web Store with benefit-led copy.",
    "category": "Productivity & SaaS",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$25 Value",
    "priceLabel": "Free ($0)",
    "badge": "PromptBase Trending",
    "downloadUrl": "/downloads/app-store-saas-directory-listing-optimization-prompts.pdf",
    "downloadFilename": "app-store-saas-directory-listing-optimization-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Short & Long Store Description",
      "Screenshot Caption Sequence",
      "Category Keyword Audit"
    ],
    "chapters": [
      {
        "title": "Short & Long Store Description",
        "summary": "Write an 80-character subtitle and structured 300-word listing highlighting top workflows and integrations...."
      },
      {
        "title": "Screenshot Caption Sequence",
        "summary": "Draft 5 bold 4-word captions for app store gallery screenshots...."
      },
      {
        "title": "Category Keyword Audit",
        "summary": "Identify high-intent category tags and search terms buyers use...."
      }
    ],
    "seoKeywords": [
      "app store saas directory listing optimization prompts",
      "free productivity & saas pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-59-retention-churn-winback-",
    "slug": "retention-churn-winback-loyalty-program-prompts",
    "title": "Retention, Churn-Winback & Loyalty Program Prompts",
    "subtitle": "PromptBase Trending \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Keep existing customers buying longer with proactive check-ins and winback offers.",
    "category": "E-Commerce & Ads",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$29 Value",
    "priceLabel": "Free ($0)",
    "badge": "PromptBase Trending",
    "downloadUrl": "/downloads/retention-churn-winback-loyalty-program-prompts.pdf",
    "downloadFilename": "retention-churn-winback-loyalty-program-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "Cancel-Flow Save Offers",
      "60-Day Winback Campaign",
      "VIP Loyalty Tier Perks"
    ],
    "chapters": [
      {
        "title": "Cancel-Flow Save Offers",
        "summary": "Match 4 cancellation reasons (too expensive, missing feature, unused, seasonal) with tailored save offers...."
      },
      {
        "title": "60-Day Winback Campaign",
        "summary": "Write a 2-email winback sequence highlighting what's new plus a time-limited comeback incentive...."
      },
      {
        "title": "VIP Loyalty Tier Perks",
        "summary": "Design 3 non-discount VIP perks that build community and repeat orders...."
      }
    ],
    "seoKeywords": [
      "retention churn winback loyalty program prompts",
      "free e-commerce & ads pdf",
      "free ai prompts pdf"
    ]
  },
  {
    "id": "pack-60-90-day-startup-go-to-mar",
    "slug": "90-day-startup-go-to-market-gtm-execution-prompts",
    "title": "90-Day Startup Go-To-Market (GTM) Execution Prompts",
    "subtitle": "PromptBase Trending \u00b7 Ready-to-Paste AI & Growth Prompt Pack",
    "hookHeadline": "Go from zero to first 20 paying customers with a week-by-week GTM sprint plan.",
    "category": "Productivity & SaaS",
    "format": "PDF Prompt Pack",
    "pagesOrSize": "PDF \u00b7 2 KB",
    "valueAnchor": "$39 Value",
    "priceLabel": "Free ($0)",
    "badge": "PromptBase Trending",
    "downloadUrl": "/downloads/90-day-startup-go-to-market-gtm-execution-prompts.pdf",
    "downloadFilename": "90-day-startup-go-to-market-gtm-execution-prompts.pdf",
    "ctaLabel": "Download Free PDF",
    "highlights": [
      "30-60-90 Day GTM Roadmap",
      "First 10 Customers Playbook",
      "Weekly Traction Scorecard"
    ],
    "chapters": [
      {
        "title": "30-60-90 Day GTM Roadmap",
        "summary": "Build a lean 90-day launch plan for [PRODUCT] under a [$500] marketing budget across SEO, outbound, and content...."
      },
      {
        "title": "First 10 Customers Playbook",
        "summary": "List 5 direct, unscalable outreach channels to land pilot users in Week 1\u20132...."
      },
      {
        "title": "Weekly Traction Scorecard",
        "summary": "Define the 5 weekly leading metrics (outreach, demos, trials, activations, revenue) to track...."
      }
    ],
    "seoKeywords": [
      "90 day startup go to market gtm execution prompts",
      "free productivity & saas pdf",
      "free ai prompts pdf"
    ]
  }
];
