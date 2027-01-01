import { ArrowUpRight, Clock, Layers, ShieldCheck, Zap } from 'lucide-react';

interface ProofGridSectionProps {
  onNavigate: (href: string) => void;
}

interface MarketTile {
  code: string;
  region: string;
  hubs: string;
  overlap: string;
  href: string;
}

const MARKET_TILES: MarketTile[] = [
  {
    code: 'IE',
    region: 'Ireland',
    hubs: 'Dublin · Cork · Galway',
    overlap: '4–5 hrs GMT overlap',
    href: '/ireland/',
  },
  {
    code: 'NL',
    region: 'Netherlands',
    hubs: 'Amsterdam · Rotterdam',
    overlap: '5–6 hrs CET overlap',
    href: '/netherlands/',
  },
  {
    code: 'EE',
    region: 'Estonia',
    hubs: 'Tallinn · Tartu',
    overlap: '6+ hrs EET overlap',
    href: '/estonia/',
  },
  {
    code: 'EU',
    region: 'Zero-Friction SLA',
    hubs: '50/50 Escrow · NDA',
    overlap: '100% IP handover',
    href: '/process/',
  },
];

interface OutcomeSpotlight {
  id: string;
  badge: string;
  metric: string;
  quote: string;
  highlight: string;
  deliverables: { label: string; icon: 'zap' | 'layers' }[];
  sprintName: string;
  href: string;
  accentColor: string;
}

const OUTCOME_SPOTLIGHTS: OutcomeSpotlight[] = [
  {
    id: 'automation-spotlight',
    badge: 'AI & n8n Automation Sprint',
    metric: '5-day delivery · $149–$299',
    quote:
      'Replaced 14 hours/week of manual HubSpot, Stripe, and Slack lead triage with a self-hosted n8n pipeline and a ',
    highlight: 'grounded AI support agent trained strictly on company docs.',
    deliverables: [
      { label: 'n8n Webhook & CRM Sync', icon: 'zap' },
      { label: 'Grounded RAG Chatbot', icon: 'layers' },
    ],
    sprintName: 'Explore AI Automation',
    href: '/ai-automation/',
    accentColor: 'rgba(37, 99, 235, 0.08)',
  },
  {
    id: 'mvp-spotlight',
    badge: 'SaaS MVP Prototype Sprint',
    metric: '10-day delivery · $249–$499',
    quote:
      'Shipped a clickable, production-deployed B2B SaaS pilot with Supabase auth, relational schema, and ',
    highlight: '98/100 Lighthouse performance ready for seed demos.',
    deliverables: [
      { label: 'Supabase Auth & Schema', icon: 'layers' },
      { label: 'Vercel Production Deploy', icon: 'zap' },
    ],
    sprintName: 'Explore SaaS MVP Sprints',
    href: '/saas-mvp-development/',
    accentColor: 'rgba(40, 51, 196, 0.08)',
  },
];

function MarketTileCard({
  tile,
  onLink,
}: {
  tile: MarketTile;
  onLink: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
}) {
  return (
    <a
      href={tile.href}
      onClick={(e) => onLink(e, tile.href)}
      className="group relative flex min-h-[140px] flex-col justify-between bg-white p-6 transition-colors duration-150 hover:bg-[var(--color-surface-subtle)]"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex h-7 items-center rounded-[var(--radius-sm)] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] px-2 font-mono text-[11.5px] font-semibold text-[var(--color-brand-navy)]">
          {tile.code}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-[var(--color-border-hairline)] bg-white px-2.5 py-1 text-[11.5px] font-medium text-[var(--color-ink-secondary)] opacity-0 translate-y-1 transition-[opacity,transform] duration-150 group-hover:opacity-100 group-hover:translate-y-0">
          <span>Explore</span>
          <ArrowUpRight className="h-3 w-3 text-[var(--color-brand-cobalt)]" aria-hidden="true" />
        </span>
      </div>

      <div className="mt-5">
        <div className="font-[var(--font-display)] text-[17px] font-bold text-[var(--color-brand-navy)]">
          {tile.region}
        </div>
        <div className="mt-1 text-[13px] text-[var(--color-ink-muted)]">{tile.hubs}</div>
        <div className="mt-2 font-mono text-[11.5px] font-medium text-[var(--color-brand-cobalt)] tabular-nums">
          {tile.overlap}
        </div>
      </div>
    </a>
  );
}

function SpotlightCard({
  spot,
  onLink,
}: {
  spot: OutcomeSpotlight;
  onLink: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
}) {
  return (
    <article className="group relative col-span-2 flex flex-col justify-between bg-white p-6 sm:p-8 transition-colors duration-150 hover:bg-[#fafcff]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        style={{
          background: `radial-gradient(90% 90% at 0% 100%, ${spot.accentColor}, transparent 70%)`,
        }}
      />

      <div className="relative flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[12px] font-semibold tracking-wide text-[var(--color-brand-cobalt)]">
          {spot.badge}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-brand-subtle)] px-3 py-1 font-mono text-[11.5px] font-medium text-[var(--color-brand-navy)] tabular-nums">
          <Clock className="h-3 w-3 text-[var(--color-brand-cobalt)]" aria-hidden="true" />
          {spot.metric}
        </span>
      </div>

      <p className="relative mt-5 text-[15.5px] leading-[1.6] text-[var(--color-ink-secondary)]">
        {spot.quote}
        <strong className="font-semibold text-[var(--color-brand-navy)]">
          {spot.highlight}
        </strong>
      </p>

      <div className="relative mt-7 flex flex-wrap items-end justify-between gap-4 border-t border-[var(--color-border-hairline)] pt-5">
        <div className="flex flex-wrap gap-2">
          {spot.deliverables.map((d) => (
            <span
              key={d.label}
              className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] px-2.5 py-1 text-[12px] font-medium text-[var(--color-ink-secondary)]"
            >
              {d.icon === 'zap' ? (
                <Zap className="h-3.5 w-3.5 text-[var(--color-brand-cobalt)]" aria-hidden="true" />
              ) : (
                <Layers className="h-3.5 w-3.5 text-[var(--color-brand-cobalt)]" aria-hidden="true" />
              )}
              {d.label}
            </span>
          ))}
        </div>

        <a
          href={spot.href}
          onClick={(e) => onLink(e, spot.href)}
          className="inline-flex items-center gap-1.5 text-right font-[var(--font-display)] text-[13.5px] font-semibold text-[var(--color-brand-cobalt)] hover:text-[var(--color-brand-hover)]"
        >
          <span>{spot.sprintName}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

/**
 * Architectural 1px-hairline proof & European market grid adapted from 21st.dev (dub.co/16-section).
 */
export function ProofGridSection({ onNavigate }: ProofGridSectionProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <section
      aria-labelledby="proof-grid-heading"
      className="border-t border-[var(--color-border-hairline)] bg-[var(--color-canvas)] py-16 lg:py-24"
    >
      <div className="container-shell">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[var(--color-brand-cobalt)]">
              European Market Coverage &amp; Sprint Architecture
            </p>
            <h2
              id="proof-grid-heading"
              className="mt-2 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.15] text-[var(--color-brand-navy)]"
            >
              Built for EU &amp; UK Teams That Ship Fast
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border-hairline)] bg-white px-3.5 py-1.5 font-mono text-[12px] text-[var(--color-ink-secondary)]">
            <ShieldCheck className="h-3.5 w-3.5 text-[var(--color-brand-cobalt)]" aria-hidden="true" />
            <span>Mutual NDA · 50/50 Escrow · Full Git Handover</span>
          </div>
        </div>

        {/* 1px Architectural Hairline Grid */}
        <div className="mt-10 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-[var(--color-border-hairline)]">
          <div className="grid grid-cols-2 gap-px lg:grid-cols-4">
            <MarketTileCard tile={MARKET_TILES[0]} onLink={handleLink} />
            <MarketTileCard tile={MARKET_TILES[1]} onLink={handleLink} />
            <SpotlightCard spot={OUTCOME_SPOTLIGHTS[0]} onLink={handleLink} />
            <SpotlightCard spot={OUTCOME_SPOTLIGHTS[1]} onLink={handleLink} />
            <MarketTileCard tile={MARKET_TILES[2]} onLink={handleLink} />
            <MarketTileCard tile={MARKET_TILES[3]} onLink={handleLink} />
          </div>
        </div>
      </div>
    </section>
  );
}
