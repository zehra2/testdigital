import {
  ArrowRight,
  CheckCircle2,
  Download,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { usePageSeo } from '../hooks/usePageSeo';

interface SalesLetterPageProps {
  onNavigate: (href: string) => void;
  onScrollToAudit: () => void;
}

const HERO_METRICS = [
  { value: '13M+', label: 'Impressions Delivered' },
  { value: '$40K+', label: 'Client Revenue Case Study' },
  { value: '86K+', label: 'Campaign Clicks Driven' },
  { value: '90-Day', label: 'Results Guarantee' },
];

const CASE_STUDIES = [
  {
    index: '01',
    title: '$40,000+ In New Revenue — How MindEngage Scaled With SEO + Ads',
    summary:
      'As an affordable online mental health platform, MindEngage.com achieved a dramatic surge in keyword visibility, search rankings, and qualified patient bookings.',
    tags: ['$40K+ Revenue', 'Keyword Visibility Surge', 'SEO + Ads'],
  },
  {
    index: '02',
    title: '462.2K Impressions & 11.5K Clicks In Just 3 Months',
    summary:
      'Combined organic search dominance with precision paid campaigns to build a compounding acquisition engine.',
    tags: ['462.2K Impressions', '11.5K Clicks', '3 Months'],
  },
  {
    index: '03',
    title: "From $10K Wasted to $50K/Year — Dr. Lisa's LMS Transformation",
    summary:
      'Replaced unreliable $10K/6-month dev churn with a custom Moodle LMS that scaled course sales to $50K/year in 12 months.',
    tags: ['Custom LMS Built', '$50K/Year Revenue', '12 Months'],
  },
  {
    index: '04',
    title: 'Page 1 for 14 Keywords in Just 15 Days',
    summary:
      'Combined On-Page SEO, KGR keyword targeting, and Google Business Profile optimization to drive 1.6K impressions in month one.',
    tags: ['14 Keywords Page 1', '15 Days', '1.6K Impressions'],
  },
  {
    index: '05',
    title: 'Music Brand Doubled Clients in 60 Days',
    summary:
      'Moved a growing music brand from Page 6 obscurity to 2x client growth in 60 days via a complete website redesign, SEO, and rebrand.',
    tags: ['2x Client Growth', '60 Days', 'Full Overhaul'],
  },
  {
    index: '06',
    title: 'Custom CRM Automation Streamlines Operations',
    summary:
      'Built a custom CRM that eliminated manual client tracking, saving hours of admin work every week while keeping pipelines organized.',
    tags: ['Full Automation', 'Zero Manual Drag', 'Custom CRM'],
  },
  {
    index: '07',
    title: '30-Year L.A. Institution — Brand & Meta Ad Campaigns',
    summary:
      'Delivered full branding and high-engagement Meta ad campaigns for a 30-year Pakistani-Indian cuisine specialist.',
    tags: ['Brand Awareness', 'Meta Ads', '30-Year Legacy'],
  },
  {
    index: '08',
    title: '1.5M Impressions, 600K Reach, 86K+ Clicks — Pure Domination',
    summary:
      '5 campaigns generating 1.5M impressions, 600K people reached, and 86K+ clicks for a UNIDO-recognized renewable energy innovator.',
    tags: ['1.5M Impressions', '600K Reach', '86K+ Clicks'],
  },
  {
    index: '09',
    title: '2,100+ Leads & PKR 430K+ Revenue on Just $318 Ad Spend',
    summary:
      'Drove 2,100+ leads, 164K+ reach, and 7,700+ clicks for Oraati across 4 lean campaigns on a $318 ad budget.',
    tags: ['2,100+ Leads', '$318 Ad Spend', 'PKR 430K+ Revenue'],
  },
];

const PAIN_POINTS = [
  {
    title: 'Invisible on Google With Zero Traffic?',
    detail:
      'Your dream customers are searching right now—but they are finding your competitors instead of you.',
  },
  {
    title: 'Website Looks Stuck in the Past?',
    detail:
      'An outdated, slow site actively pushes away high-value clients the moment they land on it.',
  },
  {
    title: 'Bleeding Money on Agencies With No Results?',
    detail:
      'You have paid thousands with zero accountability, zero transparency, and zero measurable ROI.',
  },
  {
    title: 'Feast-or-Famine Revenue?',
    detail:
      'Without predictable inbound leads, your business rides a stressful rollercoaster of good months and dry spells.',
  },
  {
    title: 'Still Depending on Referrals Only?',
    detail:
      'Referrals are great until they slow down. You need a repeatable growth engine, not hope-based marketing.',
  },
  {
    title: 'Competitors Dominating Search Results?',
    detail:
      'Every week you delay is another week competitors capture clients that should be yours.',
  },
];

const FIVE_STEPS = [
  {
    step: '01',
    title: 'Build Your Digital Headquarters',
    subtitle: 'Stop losing customers to a website that does not convert',
    bullets: [
      'Conversion-engineered website wired to Google Analytics (GA4)',
      'XML sitemap submitted and verified in Google Search Console',
      'Google Business Profile claimed and optimized for local intent',
      'Clean schema so search engines and AI agents index your brand',
    ],
  },
  {
    step: '02',
    title: 'Visibility Injection',
    subtitle: 'If they cannot find you, they cannot buy from you',
    bullets: [
      'Commercial-intent SEO targeting Page 1 rankings for core services',
      'Precision Google & Meta ad campaigns built around buyer intent',
      'Full-funnel attribution tracking every click and lead source',
    ],
  },
  {
    step: '03',
    title: 'Intelligent Engagement',
    subtitle: 'Never miss another warm lead—even at 3:00 AM',
    bullets: [
      '24/7 grounded AI agents & smart chatbots answering visitor questions',
      'Instant n8n webhook routing to Slack, CRM, and email',
      'Eliminates the 67% lead drop-off caused by slow manual replies',
    ],
  },
  {
    step: '04',
    title: 'The Conversion Engine',
    subtitle: 'Traffic means nothing if it does not turn into revenue',
    bullets: [
      'Frictionless sales journey where visitors feel guided, not pushed',
      'Higher conversion rates without increasing ad spend',
      'Clear, compelling CTAs and risk-reversal guarantees',
    ],
  },
  {
    step: '05',
    title: 'The Scale-Up Partnership',
    subtitle: 'When you win, we win—compounding predictable pipeline',
    bullets: [
      'Double down on winning channels, keywords, and ad creatives',
      'Systematic testing to bring 3–7+ qualified new clients per month',
      'Transparent reporting tied directly to pipeline and ROI',
    ],
  },
];

const TESTIMONIALS = [
  {
    initials: 'AR',
    name: 'Alex R.',
    role: 'Startup Founder',
    quote:
      'I had an idea but no idea how to bring it online. This team built my website, custom software, and marketing system from scratch—and in 90 days I started seeing $20K in new revenue every month.',
  },
  {
    initials: 'DT',
    name: 'Daniel T.',
    role: 'SaaS Entrepreneur',
    quote:
      'I struggled to manage developers and marketing at the same time. They built a custom CRM and growth system that automated everything. Within 3 months, client acquisition doubled.',
  },
  {
    initials: 'LK',
    name: 'Lina K.',
    role: 'Creative Agency Founder',
    quote:
      'They gave us a complete digital overhaul. Our Google rankings shot up, our website finally converts, and leads now come to us instead of us chasing them.',
  },
  {
    initials: 'MJ',
    name: 'M. Johnson',
    role: 'Business Owner',
    quote:
      'This team does not just build software—they build revenue engines. Our new website, SEO, and marketing system generated $30K in sales within the first two months.',
  },
];

export function SalesLetterPage({ onNavigate, onScrollToAudit }: SalesLetterPageProps) {
  usePageSeo({
    title: 'Scale Your Business in 90 Days | 5Digital Proven Growth System',
    description:
      'We have helped businesses achieve over 13 million impressions and transform online visibility into revenue. Explore our 5-step growth system, 9 case studies, and 90-day guarantee.',
    path: '/sales-letter/',
  });

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#162259] bg-[#05092b] py-16 text-white lg:py-24">
        <div className="container-shell">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#2d3d85] bg-[#0a1347] px-3.5 py-1.5 font-mono text-[12px] font-medium text-[#fde68a]">
                <Sparkles className="h-3.5 w-3.5 text-[#fbbf24]" aria-hidden="true" />
                <span>$1,000 Worth of Growth Framework Included Free</span>
              </p>

              <h1 className="mt-5 font-[var(--font-display)] text-[clamp(2.1rem,3.9vw,3.35rem)] font-bold leading-[1.09] tracking-[-0.03em] text-white">
                We&apos;ve Helped Businesses Achieve Over 13 Million Impressions &amp;
                Transform Visibility Into Revenue
              </h1>

              <p className="mt-4 max-w-[56ch] text-[16.5px] leading-[1.65] text-[#cbd5e1]">
                Stop guessing. Start growing. Our proven 5-step system turns invisible
                brands into automated revenue machines—backed by 9 real case studies and
                a 90-day results guarantee.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onScrollToAudit}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[#2563eb] px-6 py-3 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#1d4ed8] cursor-pointer"
                >
                  <span>Get Your Free Strategy Session</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href="#case-studies"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-[var(--radius-md)] border border-[#2d3d85] bg-[#0a1347] px-5 py-3 text-[14.5px] font-semibold text-white transition-colors hover:border-[#60a5fa] hover:bg-[#101e63]"
                >
                  See Case Studies
                </a>

                <a
                  href="/downloads/5digital-creative-brief-presentation.pdf"
                  download="5Digital-Creative-Brief-Presentation.pdf"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[var(--radius-md)] border border-white/15 bg-white/5 px-4 py-3 text-[13.5px] font-medium text-[#93c5fd] transition-colors hover:border-[#60a5fa] hover:text-white"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Creative Brief PDF</span>
                </a>
              </div>

              <dl className="mt-9 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-4">
                {HERO_METRICS.map((m) => (
                  <div key={m.label}>
                    <dt className="text-[11.5px] text-[#94a3b8]">{m.label}</dt>
                    <dd className="mt-0.5 font-mono text-[20px] font-bold text-white tabular-nums">
                      {m.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[#2d3d85] bg-[#0a1347] shadow-2xl">
                <img
                  src="/images/sales-letter/hero_banner.png"
                  alt="5Digital 90-Day Proven Digital Growth System"
                  className="w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CASE STUDIES */}
      <section id="case-studies" className="bg-[var(--color-canvas)] py-16 lg:py-24">
        <div className="container-shell">
          <div className="max-w-2xl">
            <p className="font-mono text-[12.5px] font-semibold text-[var(--color-brand-cobalt)]">
              Real Results. Real Clients.
            </p>
            <h2 className="mt-2 font-[var(--font-display)] text-[clamp(1.85rem,3vw,2.5rem)] font-bold leading-[1.15] text-[var(--color-brand-navy)]">
              Case Studies That Speak Louder Than Promises
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.6] text-[var(--color-ink-secondary)]">
              We do not just talk—we deliver. Here are 9 documented transformations
              across SEO, paid ads, custom LMS/CRM builds, and full digital overhauls.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CASE_STUDIES.map((cs) => (
              <article
                key={cs.index}
                className="flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-white p-6 shadow-[var(--shadow-card)]"
              >
                <div>
                  <span className="font-mono text-[12px] font-semibold text-[var(--color-brand-cobalt)]">
                    CASE STUDY {cs.index}
                  </span>
                  <h3 className="mt-2.5 font-[var(--font-display)] text-[18px] font-bold leading-[1.3] text-[var(--color-brand-navy)]">
                    {cs.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-[var(--color-ink-secondary)]">
                    {cs.summary}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-[var(--color-border-hairline)] pt-4">
                  {cs.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[var(--color-brand-subtle)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--color-brand-navy)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PAIN POINTS */}
      <section className="border-t border-[var(--color-border-hairline)] bg-white py-16 lg:py-20">
        <div className="container-shell">
          <div className="max-w-2xl">
            <p className="font-mono text-[12.5px] font-semibold text-[var(--color-brand-cobalt)]">
              Be Honest With Yourself
            </p>
            <h2 className="mt-2 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.4rem)] font-bold text-[var(--color-brand-navy)]">
              Does This Sound Like You?
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PAIN_POINTS.map((item) => (
              <div
                key={item.title}
                className="rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-6"
              >
                <h3 className="font-[var(--font-display)] text-[17px] font-bold text-[var(--color-brand-navy)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[var(--color-ink-secondary)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 90-DAY GUARANTEE */}
      <section className="border-y border-[#162259] bg-[#05092b] py-16 text-white lg:py-20">
        <div className="container-shell">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4 flex justify-center">
              <img
                src="/images/sales-letter/guarantee_shield.png"
                alt="5Digital 90-Day Guarantee Shield"
                className="max-h-[280px] w-auto rounded-[var(--radius-lg)] object-contain"
                loading="lazy"
              />
            </div>

            <div className="lg:col-span-8">
              <p className="inline-flex items-center gap-2 font-mono text-[12.5px] font-semibold text-[#fde68a]">
                <ShieldCheck className="h-4 w-4 text-[#fbbf24]" aria-hidden="true" />
                <span>90-Day Guarantee &amp; Complete Risk Reversal</span>
              </p>
              <h2 className="mt-3 font-[var(--font-display)] text-[clamp(1.8rem,3vw,2.5rem)] font-bold leading-[1.15] text-white">
                If You Don&apos;t See Measurable Improvements in 90 Days — We Work For
                FREE Until Those Results Appear.
              </h2>
              <p className="mt-4 max-w-[58ch] text-[15.5px] leading-[1.65] text-[#cbd5e1]">
                No gimmicks. No excuses. Measurable improvements in traffic, visibility,
                credibility, and inquiries—or we keep working until you see them.
              </p>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={onScrollToAudit}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[#2563eb] px-6 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#1d4ed8] cursor-pointer"
                >
                  <span>Claim Your Risk-Free Strategy Call</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THE 5-STEP PROVEN SYSTEM */}
      <section className="bg-[var(--color-canvas)] py-16 lg:py-24">
        <div className="container-shell">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-[12.5px] font-semibold text-[var(--color-brand-cobalt)]">
                $1,000 Worth of Framework — Free
              </p>
              <h2 className="mt-2 font-[var(--font-display)] text-[clamp(1.8rem,3vw,2.5rem)] font-bold leading-[1.15] text-[var(--color-brand-navy)]">
                The 5-Step Proven System That Turns Businesses Into Revenue Machines
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.6] text-[var(--color-ink-secondary)]">
                Most businesses do not have a sales problem—they have a visibility,
                engagement, and conversion problem all at once. We fix all three.
              </p>
            </div>
            <div className="lg:col-span-5">
              <img
                src="/images/sales-letter/agency_team.png"
                alt="5Digital Global Digital Engineering & Growth Team"
                className="w-full rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] object-cover shadow-md"
                loading="lazy"
              />
            </div>
          </div>

          <div className="mt-12 space-y-5">
            {FIVE_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-white p-6 sm:p-8"
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div className="max-w-xl">
                    <span className="font-mono text-[12.5px] font-semibold text-[var(--color-brand-cobalt)]">
                      STEP {item.step}
                    </span>
                    <h3 className="mt-1 font-[var(--font-display)] text-[21px] font-bold text-[var(--color-brand-navy)]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[14.5px] text-[var(--color-ink-muted)]">
                      {item.subtitle}
                    </p>
                  </div>

                  <ul className="grid flex-1 grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {item.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2 text-[13.5px] leading-[1.5] text-[var(--color-ink-secondary)]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand-cobalt)]"
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS & FINAL CTA */}
      <section className="border-t border-[var(--color-border-hairline)] bg-white py-16 lg:py-20">
        <div className="container-shell">
          <div className="max-w-2xl">
            <p className="font-mono text-[12.5px] font-semibold text-[var(--color-brand-cobalt)]">
              Client Success Stories
            </p>
            <h2 className="mt-2 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.35rem)] font-bold text-[var(--color-brand-navy)]">
              Don&apos;t Take Our Word For It — Hear From Our Clients
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.name}
                className="flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-6"
              >
                <div>
                  <div className="flex gap-1 text-[#fbbf24]" aria-label="5 out of 5 stars">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="mt-3 text-[15px] leading-[1.65] text-[var(--color-ink-primary)]">
                    “{t.quote}”
                  </p>
                </div>

                <footer className="mt-5 flex items-center gap-3 border-t border-[var(--color-border-hairline)] pt-4">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-brand-navy)] font-mono text-[12px] font-bold text-white">
                    {t.initials}
                  </span>
                  <div>
                    <div className="font-[var(--font-display)] text-[14px] font-bold text-[var(--color-brand-navy)]">
                      {t.name}
                    </div>
                    <div className="text-[12.5px] text-[var(--color-ink-muted)]">{t.role}</div>
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-[var(--radius-lg)] border border-[var(--color-brand-cobalt)]/30 bg-[var(--color-brand-subtle)]/60 p-7 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-[var(--font-display)] text-[20px] font-bold text-[var(--color-brand-navy)]">
                Ready to Stop Losing Clients &amp; Start Scaling Your Revenue?
              </h3>
              <p className="mt-1 text-[14.5px] text-[var(--color-ink-secondary)]">
                No credit card required · Free 24-Hr strategy audit · 90-day guarantee.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={onScrollToAudit}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-brand-cobalt)] px-6 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[var(--color-brand-hover)] cursor-pointer"
              >
                <span>Get Free Strategy Session</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href="/pricing/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/pricing/');
                }}
                className="inline-flex min-h-[46px] items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-white px-5 py-2.5 text-[14px] font-semibold text-[var(--color-brand-navy)] hover:border-[var(--color-brand-cobalt)]"
              >
                View Fixed Packages
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
