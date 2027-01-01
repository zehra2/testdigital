import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Download } from 'lucide-react';
import { ProofGridSection } from '../components/ProofGridSection';
import { TechStackBar } from '../components/TechStackBar';
import { FREE_RESOURCES } from '../data/resourcesCatalog';
import { usePageSeo } from '../hooks/usePageSeo';

const HeroMonolithScene = lazy(() =>
  import('../components/three/HeroMonolithScene').then((m) => ({
    default: m.HeroMonolithScene,
  }))
);

const SprintMorphStage = lazy(() =>
  import('../components/three/SprintMorphStage').then((m) => ({
    default: m.SprintMorphStage,
  }))
);

interface HomePageProps {
  onNavigate: (href: string) => void;
  onScrollToAudit: () => void;
}

const PRODUCTIZED_SPRINTS = [
  {
    index: '01',
    title: 'Business Websites',
    price: 'From $199',
    turnaround: '4–12 Days',
    href: '/web-development/',
    summary:
      'Conversion-focused small business websites and landing pages engineered in WordPress or Next.js.',
    deliverables: [
      'Mobile-first responsive UI with 95+ Lighthouse speed target',
      'Technical on-page SEO, JSON-LD schema & GA4 analytics wiring',
      'Full Git/WordPress credential handover & 100% domain ownership',
    ],
  },
  {
    index: '02',
    title: 'AI & n8n Automation',
    price: 'From $149',
    turnaround: '3–7 Days',
    href: '/ai-automation/',
    summary:
      'Resilient n8n workflows, CRM lead routing, and grounded AI support chatbots trained on your docs.',
    deliverables: [
      'Automated webhook triggers & multi-app API synchronization',
      'Grounded AI chatbot trained strictly on your PDFs and URLs',
      'Client-owned API credentials, error alerts & JSON runbooks',
    ],
  },
  {
    index: '03',
    title: 'SaaS MVP Prototypes',
    price: 'From $249',
    turnaround: '7–12 Days',
    href: '/saas-mvp-development/',
    summary:
      'Clickable and functional SaaS prototypes built for European founders validating early demand.',
    deliverables: [
      'Interactive core product flow ready for live user demos',
      'Supabase authentication & clean relational starter schema',
      'Production deployment with 100% source code ownership',
    ],
  },
  {
    index: '04',
    title: 'Technical SEO Kickstart',
    price: 'From $149',
    turnaround: '5–8 Days',
    href: '/seo-services/',
    summary:
      'Crawl remediation, structured data, and speed engineering for compounding organic visibility.',
    deliverables: [
      'Core Web Vitals, redirect map & indexation error fixes',
      'Commercial EU keyword architecture & metadata optimization',
      'Valid JSON-LD schema & Google Search Console verification',
    ],
  },
];

const COMPARISON_ROWS = [
  {
    feature: 'Starting Budget',
    traditional: '$3,000–$10,000+',
    fiveDigital: '$149–$499 fixed',
  },
  {
    feature: 'Turnaround Time',
    traditional: '6–12 weeks',
    fiveDigital: '4–12 days',
  },
  {
    feature: 'Billing Model',
    traditional: 'Hourly retainers',
    fiveDigital: '50/50 milestone escrow',
  },
  {
    feature: 'IP & Code Ownership',
    traditional: 'Often locked',
    fiveDigital: '100% full handover',
  },
];

const PROCESS_STEPS = [
  {
    step: '01.',
    title: 'Fixed Scope & Mutual NDA',
    detail:
      'We document exact deliverables, acceptance criteria, and a fixed price before writing a single line of code. A Mutual NDA is signed prior to repository or credential access.',
  },
  {
    step: '02.',
    title: '50% Kickoff Deposit',
    detail:
      'Fund 50% via milestone escrow to lock your sprint slot. Work begins immediately with 4–6 hours of daily CET/GMT overlap on Slack and Google Meet.',
  },
  {
    step: '03.',
    title: 'Staging Review & 2 Revision Rounds',
    detail:
      'Inspect your live staging URL or n8n test execution mid-sprint. Two focused revision rounds are included to polish copy layout, edge cases, and responsiveness.',
  },
  {
    step: '04.',
    title: 'Production Launch & 100% Credential Handover',
    detail:
      'Once you sign off on staging, we deploy to your live domain or cloud infrastructure, transfer 100% of code, API keys, and documentation, and release the final 50%.',
  },
];

const OPERATIONAL_SPEC = [
  { label: 'CET / GMT Overlap', value: '4–6 hrs daily' },
  { label: 'Milestone Protection', value: '50 / 50 escrow' },
  { label: 'Ownership Transfer', value: '100% repo & keys' },
];

function HeroStageFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-[#05092b]"
    >
      <div
        className="absolute right-[10%] top-1/2 h-[360px] w-[360px] -translate-y-1/2 rounded-full opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(37,99,235,0.55) 0%, rgba(40,51,196,0.22) 48%, rgba(5,9,43,0) 72%)',
        }}
      />
    </div>
  );
}

function SprintStageFallback() {
  return (
    <div
      aria-hidden="true"
      className="flex h-[400px] sm:h-[460px] lg:h-[540px] w-full items-center justify-center rounded-[var(--radius-lg)] border border-[#1a2763] bg-[#070d33]"
    >
      <span className="font-mono text-[12px] text-[#93c5fd]">
        Initializing 3D Sprint Stage...
      </span>
    </div>
  );
}

export function HomePage({ onNavigate, onScrollToAudit }: HomePageProps) {
  usePageSeo({
    title: '5Digital | Fixed-Price Web Development, AI Automation & SEO',
    description:
      'High-performing business websites, n8n workflows, and SaaS MVP prototypes delivered in 4–12 days. Fixed packages under $500 for startups and SMEs.',
    path: '/',
  });

  const heroRef = useRef<HTMLElement | null>(null);
  const [heroScrollProgress, setHeroScrollProgress] = useState(0);
  const [activeSprint, setActiveSprint] = useState(0);
  const [activeProcessStep, setActiveProcessStep] = useState(0);

  // Subtle passive scroll progress tracking for the 3D Hero Monolith parallax
  useEffect(() => {
    let ticking = false;
    const updateScroll = () => {
      ticking = false;
      const el = heroRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(rect.height, 1);
      const progress = Math.min(Math.max(-rect.top / total, 0), 1);
      setHeroScrollProgress(progress);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <>
      {/* ACT 1: FULL-BLEED 3D ARCHITECTURAL HERO STAGE */}
      <section
        ref={heroRef}
        className="relative overflow-hidden border-b border-[#162259] bg-[#05092b] text-white"
      >
        {/* Interactive WebGL 3D "5" Monolith Canvas */}
        <Suspense fallback={<HeroStageFallback />}>
          <HeroMonolithScene scrollProgress={heroScrollProgress} />
        </Suspense>

        {/* Left-side quiet editorial contrast scrim so typography stays crisp over WebGL */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(5,9,43,0.94) 0%, rgba(5,9,43,0.82) 44%, rgba(5,9,43,0.18) 76%, rgba(5,9,43,0.05) 100%)',
          }}
        />

        {/* Subtle architectural dot-grid inspired by 21st.dev (n8n.io/01-section) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'radial-gradient(rgba(147, 197, 253, 0.35) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        {/* Semantic DOM Foreground (pointer-events-none wrapper lets users drag the 3D monolith on the right) */}
        <div className="pointer-events-none relative z-10 container-shell flex min-h-[calc(100vh-72px)] flex-col justify-between py-12 lg:py-16">
          <div className="my-auto max-w-[650px] pt-4 pb-8 lg:pt-8 lg:pb-10">
            <p className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-[#2d3d85] bg-[#0a1347]/80 px-3.5 py-1.5 font-mono text-[12.5px] font-medium text-[#93c5fd] tabular-nums backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#34d399]" aria-hidden="true" />
              <span>Accepting New Sprints</span>
              <span aria-hidden="true">·</span>
              <span>4–12 Day Delivery</span>
            </p>

            <h1 className="pointer-events-auto mt-5 font-[var(--font-display)] text-[clamp(2.25rem,4.1vw,3.65rem)] font-bold leading-[1.07] tracking-[-0.03em] text-white">
              Digital Solutions Engineered for Growth. Delivered Without the Agency
              Overhead.
            </h1>

            <p className="pointer-events-auto mt-5 max-w-[58ch] text-[16.5px] leading-[1.65] text-[#cbd5e1]">
              We build high-converting business websites, autonomous n8n workflows, and
              clickable SaaS prototypes for European startups and SMEs—starting under $500
              with fixed scopes and guaranteed turnarounds.
            </p>

            <div className="pointer-events-auto mt-7 flex flex-wrap items-center gap-4">
              <a
                href="/pricing/"
                onClick={(e) => handleLink(e, '/pricing/')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[#2563eb] px-6 py-3 text-[14.5px] font-semibold text-white transition-colors duration-150 hover:bg-[#1d4ed8] whitespace-nowrap shrink-0"
              >
                <span>Explore Fixed Packages</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#audit-form"
                onClick={(e) => {
                  e.preventDefault();
                  onScrollToAudit();
                }}
                className="inline-flex min-h-[48px] items-center justify-center rounded-[var(--radius-md)] border border-[#2d3d85] bg-[#0a1347] px-6 py-3 text-[14.5px] font-semibold text-white transition-colors duration-150 hover:border-[#60a5fa] hover:bg-[#101e63] whitespace-nowrap shrink-0"
              >
                Claim Free 24-Hr Website Audit
              </a>
            </div>

            <dl className="pointer-events-auto mt-8 grid max-w-[540px] grid-cols-3 gap-3 border-t border-white/10 pt-5">
              <div>
                <dt className="text-[11.5px] text-[#94a3b8]">Starting Sprint</dt>
                <dd className="mt-0.5 font-mono text-[14px] font-semibold text-white tabular-nums">
                  From $149
                </dd>
              </div>
              <div>
                <dt className="text-[11.5px] text-[#94a3b8]">Lighthouse Target</dt>
                <dd className="mt-0.5 font-mono text-[14px] font-semibold text-white tabular-nums">
                  95+ Score
                </dd>
              </div>
              <div>
                <dt className="text-[11.5px] text-[#94a3b8]">Ownership</dt>
                <dd className="mt-0.5 font-mono text-[14px] font-semibold text-white tabular-nums">
                  100% IP &amp; Git
                </dd>
              </div>
            </dl>
          </div>

          {/* Tech Stack Trust Bar anchored at bottom of 3D Hero Stage */}
          <div className="pointer-events-auto">
            <TechStackBar variant="dark" />
          </div>
        </div>
      </section>

      {/* ACT 2: INTERACTIVE 3D SPRINT MORPH SHOWCASE + PRODUCTIZED SOLUTIONS GRID */}
      <section className="py-16 lg:py-24">
        <div className="container-shell">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium text-[var(--color-brand-cobalt)]">
                Fixed-Price Software Development &amp; Growth
              </p>
              <h2 className="mt-2 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.15] text-[var(--color-brand-navy)]">
                Fixed-Scope Sprints Under $500
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.6] text-[var(--color-ink-secondary)]">
                As a productized digital solutions agency, we deliver affordable web
                development and AI automation in predictable fixed scopes—zero hourly drift.
                Select any sprint below to inspect its 3D architecture.
              </p>
            </div>

            <a
              href="/pricing/"
              onClick={(e) => handleLink(e, '/pricing/')}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--color-brand-cobalt)] hover:text-[var(--color-brand-hover)] whitespace-nowrap shrink-0"
            >
              <span>View full pricing matrix</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Sticky Interactive 3D Morph Stage */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <Suspense fallback={<SprintStageFallback />}>
                <SprintMorphStage
                  activeIndex={activeSprint}
                  onSelectSprint={setActiveSprint}
                />
              </Suspense>
            </div>

            {/* 4 Productized Sprint Cards (Hover/Focus morphs the 3D Stage) */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              {PRODUCTIZED_SPRINTS.map((sprint, idx) => {
                const isActive = activeSprint === idx;
                return (
                  <article
                    key={sprint.title}
                    onMouseEnter={() => setActiveSprint(idx)}
                    onFocusCapture={() => setActiveSprint(idx)}
                    onClick={() => setActiveSprint(idx)}
                    className={`flex flex-col justify-between rounded-[var(--radius-lg)] border bg-white p-6 transition-[color,background-color,border-color,box-shadow] duration-150 ${
                      isActive
                        ? 'border-[var(--color-brand-cobalt)] shadow-[0_8px_28px_rgba(37,99,235,0.1)]'
                        : 'border-[var(--color-border-hairline)] shadow-[var(--shadow-card)] hover:border-[var(--color-brand-cobalt)]'
                    }`}
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-4 border-b border-[var(--color-border-hairline)] pb-3.5">
                        <span className="font-mono text-[12.5px] font-medium text-[var(--color-brand-cobalt)] tabular-nums">
                          {sprint.index}. · {sprint.turnaround}
                        </span>
                        <span className="font-mono text-[15.5px] font-semibold text-[var(--color-brand-navy)] tabular-nums whitespace-nowrap">
                          {sprint.price}
                        </span>
                      </div>

                      <h3 className="mt-4 font-[var(--font-display)] text-[20px] font-bold text-[var(--color-brand-navy)]">
                        {sprint.title}
                      </h3>

                      <p className="mt-2 text-[14px] leading-[1.6] text-[var(--color-ink-secondary)]">
                        {sprint.summary}
                      </p>

                      <ul className="mt-4 space-y-2">
                        {sprint.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-[13.5px] leading-[1.55] text-[var(--color-ink-secondary)]"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand-cobalt)]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 border-t border-[var(--color-border-hairline)] pt-4">
                      <a
                        href={sprint.href}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleLink(e, sprint.href);
                        }}
                        className="inline-flex items-center gap-1.5 font-[var(--font-display)] text-[14px] font-semibold text-[var(--color-brand-cobalt)] transition-colors hover:text-[var(--color-brand-hover)]"
                      >
                        <span>Explore {sprint.title}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ACT 2.5: EUROPEAN MARKET COVERAGE & OUTCOME PROOF GRID */}
      <ProofGridSection onNavigate={onNavigate} />

      {/* ACT 3: REMOTE VALUE COMPARISON TABLE */}
      <section className="border-t border-[var(--color-border-hairline)] bg-white py-16 lg:py-24">
        <div className="container-shell">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-[13px] font-medium text-[var(--color-brand-cobalt)]">
                Transparent Economics
              </p>
              <h2 className="mt-2 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.15] text-[var(--color-brand-navy)]">
                Why Growing Businesses Choose Our Remote Sprint Model
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.65] text-[var(--color-ink-secondary)]">
                Operating remotely from Pakistan with 4–6 hours of daily CET/GMT overlap lets
                European startups fund production small business websites and automation
                without paying local agency real estate and retainer overhead.
              </p>
            </div>

            <dl className="grid grid-cols-3 gap-3 lg:col-span-5">
              {OPERATIONAL_SPEC.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-[var(--radius-md)] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-3.5"
                >
                  <dt className="text-[11.5px] font-medium text-[var(--color-ink-muted)]">
                    {spec.label}
                  </dt>
                  <dd className="mt-1 font-mono text-[13.5px] font-semibold text-[var(--color-brand-navy)] tabular-nums">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-10 overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)]">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--color-border-hairline)] bg-[var(--color-canvas)]">
                  <th
                    scope="col"
                    className="px-6 py-4 font-[var(--font-display)] text-[13.5px] font-semibold text-[var(--color-brand-navy)]"
                  >
                    Feature
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-4 font-[var(--font-display)] text-[13.5px] font-semibold text-[var(--color-ink-muted)]"
                  >
                    Traditional Local Agency
                  </th>
                  <th
                    scope="col"
                    className="bg-[var(--color-brand-subtle)] px-6 py-4 font-[var(--font-display)] text-[13.5px] font-semibold text-[var(--color-brand-navy)]"
                  >
                    5Digital Remote Sprint
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border-hairline)] text-[14.5px]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="bg-white">
                    <th
                      scope="row"
                      className="px-6 py-4.5 font-[var(--font-display)] font-semibold text-[var(--color-brand-navy)]"
                    >
                      {row.feature}
                    </th>
                    <td className="px-6 py-4.5 text-[var(--color-ink-muted)] tabular-nums">
                      {row.traditional}
                    </td>
                    <td className="bg-[var(--color-brand-subtle)]/55 px-6 py-4.5 font-medium text-[var(--color-brand-navy)] tabular-nums">
                      <span className="inline-flex items-center gap-2">
                        <Check
                          className="h-4 w-4 shrink-0 text-[var(--color-brand-cobalt)]"
                          aria-hidden="true"
                        />
                        <span>{row.fiveDigital}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ACT 4: 4-STEP TRANSPARENT PROCESS WITH MILESTONE PROGRESS RAIL */}
      <section className="border-t border-[var(--color-border-hairline)] bg-[var(--color-canvas)] py-16 lg:py-24">
        <div className="container-shell">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium text-[var(--color-brand-cobalt)]">
                Milestone Accountability
              </p>
              <h2 className="mt-2 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.15] text-[var(--color-brand-navy)]">
                How We Deliver Remotely With Zero Friction
              </h2>
            </div>
            <a
              href="/process/"
              onClick={(e) => handleLink(e, '/process/')}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--color-brand-cobalt)] hover:text-[var(--color-brand-hover)] whitespace-nowrap shrink-0"
            >
              <span>Read full trust &amp; security protocol</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Interactive architectural progress rail */}
          <div
            aria-hidden="true"
            className="mt-10 hidden h-[2px] w-full overflow-hidden rounded-full bg-[var(--color-border-hairline)] lg:block"
          >
            <div
              className="h-full bg-[var(--color-brand-cobalt)] transition-all duration-300 ease-out"
              style={{ width: `${((activeProcessStep + 1) / PROCESS_STEPS.length) * 100}%` }}
            />
          </div>

          <ol className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, idx) => {
              const isHighlighted = idx <= activeProcessStep;
              return (
                <li
                  key={item.step}
                  onMouseEnter={() => setActiveProcessStep(idx)}
                  onClick={() => setActiveProcessStep(idx)}
                  className={`flex flex-col rounded-[var(--radius-lg)] border bg-white p-6 transition-colors duration-150 ${
                    isHighlighted
                      ? 'border-[var(--color-brand-cobalt)]/70'
                      : 'border-[var(--color-border-hairline)]'
                  }`}
                >
                  <span className="font-mono text-[13px] font-medium text-[var(--color-brand-cobalt)] tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-[var(--font-display)] text-[17px] font-semibold leading-[1.3] text-[var(--color-brand-navy)]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-[var(--color-ink-secondary)]">
                    {item.detail}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ACT 5: FREE E-COMMERCE RESOURCE VAULT SPOTLIGHT */}
      <section className="border-t border-[var(--color-border-hairline)] bg-white py-16 lg:py-20">
        <div className="container-shell">
          <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)]">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="p-6 sm:p-10 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full bg-[var(--color-brand-cobalt)] px-3 py-1 font-mono text-[11.5px] font-semibold text-white">
                    Free Resource Vault
                  </span>
                  <span className="font-mono text-[12px] text-[var(--color-ink-muted)] line-through tabular-nums">
                    {FREE_RESOURCES[0].valueAnchor}
                  </span>
                  <span className="rounded-[var(--radius-sm)] bg-[var(--color-semantic-success-bg)] px-2.5 py-0.5 font-mono text-[12px] font-bold text-[var(--color-semantic-success)] tabular-nums">
                    {FREE_RESOURCES[0].priceLabel}
                  </span>
                </div>

                <h2 className="mt-4 font-[var(--font-display)] text-[clamp(1.6rem,2.6vw,2.15rem)] font-bold leading-[1.18] text-[var(--color-brand-navy)]">
                  {FREE_RESOURCES[0].title}
                </h2>

                <p className="mt-3 text-[15px] leading-[1.6] text-[var(--color-ink-secondary)]">
                  {FREE_RESOURCES[0].hookHeadline}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3.5">
                  <a
                    href={FREE_RESOURCES[0].downloadUrl}
                    download={FREE_RESOURCES[0].downloadFilename}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-brand-cobalt)] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-brand-hover)]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download Free PDF (12 Pages)</span>
                  </a>

                  <a
                    href="/resources/"
                    onClick={(e) => handleLink(e, '/resources/')}
                    className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-white px-5 py-2.5 text-[14px] font-semibold text-[var(--color-brand-navy)] transition-colors duration-150 hover:border-[var(--color-brand-cobalt)] hover:text-[var(--color-brand-cobalt)]"
                  >
                    <span>Browse All Free Resources</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="h-full border-t border-[var(--color-border-hairline)] bg-[#05092b] lg:col-span-5 lg:border-l lg:border-t-0">
                <img
                  src={FREE_RESOURCES[0].coverImage}
                  alt={`${FREE_RESOURCES[0].title} — Free PDF Playbook`}
                  className="h-full max-h-[340px] w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
