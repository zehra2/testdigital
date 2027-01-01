import { useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  Download,
  FileText,
  Search,
  Tag,
} from 'lucide-react';
import {
  FREE_RESOURCES,
  RESOURCE_CATEGORIES,
  type ResourceCategory,
  type ResourceItem,
} from '../data/resourcesCatalog';
import { usePageSeo } from '../hooks/usePageSeo';

interface ResourcesPageProps {
  onNavigate: (href: string) => void;
  onScrollToAudit: () => void;
}

const INITIAL_VISIBLE = 12;

function ResourceCard({
  item,
  onNavigate,
}: {
  item: ResourceItem;
  onNavigate: (href: string) => void;
}) {
  const [showPreview, setShowPreview] = useState(false);

  const handleSecondary = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-white shadow-[var(--shadow-card)] transition-[border-color,box-shadow] duration-150 hover:border-[var(--color-brand-cobalt)] hover:shadow-[0_12px_32px_rgba(37,99,235,0.08)]">
      <div>
        {item.coverImage ? (
          <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--color-border-hairline)] bg-[#05092b]">
            <img
              src={item.coverImage}
              alt={`${item.title} — ${item.format} cover`}
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute left-4 top-4 flex items-center gap-2">
              <span className="rounded-full bg-[#2563eb] px-3 py-1 font-mono text-[11px] font-semibold text-white shadow-sm">
                {item.badge}
              </span>
              <span className="rounded-full border border-white/20 bg-[#05092b]/80 px-2.5 py-1 font-mono text-[11px] font-medium text-[#93c5fd] backdrop-blur-sm">
                {item.format}
              </span>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between border-b border-[var(--color-border-hairline)] bg-[var(--color-surface-subtle)] px-6 py-3.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border-hairline)] bg-white px-3 py-1 font-mono text-[11.5px] font-semibold text-[var(--color-brand-cobalt)]">
              <Tag className="h-3 w-3" aria-hidden="true" />
              {item.badge}
            </span>
            <span className="font-mono text-[11.5px] text-[var(--color-ink-muted)]">
              {item.format}
            </span>
          </div>
        )}

        <div className="p-6">
          <div className="flex items-center justify-between gap-3 border-b border-[var(--color-border-hairline)] pb-4">
            <span className="font-mono text-[12px] font-medium text-[var(--color-ink-muted)] tabular-nums">
              {item.category} · {item.pagesOrSize}
            </span>
            <div className="flex items-baseline gap-2 shrink-0">
              <span className="font-mono text-[12px] text-[var(--color-ink-muted)] line-through tabular-nums">
                {item.valueAnchor}
              </span>
              <span className="rounded-[var(--radius-sm)] bg-[var(--color-semantic-success-bg)] px-2.5 py-0.5 font-mono text-[13px] font-bold text-[var(--color-semantic-success)] tabular-nums">
                {item.priceLabel}
              </span>
            </div>
          </div>

          <h3 className="mt-4 font-[var(--font-display)] text-[19.5px] font-bold leading-[1.25] text-[var(--color-brand-navy)]">
            {item.title}
          </h3>

          <p className="mt-1.5 text-[13px] font-medium text-[var(--color-brand-cobalt)]">
            {item.subtitle}
          </p>

          <p className="mt-3 rounded-[var(--radius-md)] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-3.5 text-[13.5px] leading-[1.55] text-[var(--color-ink-primary)]">
            “{item.hookHeadline}”
          </p>

          <ul className="mt-4 space-y-2">
            {item.highlights.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-[13px] leading-[1.5] text-[var(--color-ink-secondary)]"
              >
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand-cobalt)]"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4">
            <button
              type="button"
              onClick={() => setShowPreview((prev) => !prev)}
              aria-expanded={showPreview}
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--color-ink-secondary)] hover:text-[var(--color-brand-cobalt)] cursor-pointer"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{showPreview ? 'Hide prompt preview' : 'Preview what’s inside'}</span>
            </button>

            {showPreview && (
              <div className="mt-3 space-y-2.5 rounded-[var(--radius-md)] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-3.5">
                {item.chapters.map((ch) => (
                  <div key={ch.title}>
                    <div className="font-mono text-[12px] font-semibold text-[var(--color-brand-navy)]">
                      {ch.title}
                    </div>
                    <p className="mt-0.5 text-[12.5px] leading-[1.5] text-[var(--color-ink-secondary)]">
                      {ch.summary}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border-hairline)] bg-[var(--color-canvas)]/70 p-5">
        <a
          href={item.downloadUrl}
          download={item.downloadFilename}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-brand-cobalt)] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-brand-hover)] whitespace-nowrap"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>{item.ctaLabel}</span>
        </a>

        {item.secondaryHref && item.secondaryLabel && (
          <a
            href={item.secondaryHref}
            onClick={(e) => handleSecondary(e, item.secondaryHref!)}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-white px-4 py-2.5 text-[13.5px] font-semibold text-[var(--color-brand-navy)] transition-colors hover:border-[var(--color-brand-cobalt)] hover:text-[var(--color-brand-cobalt)] whitespace-nowrap"
          >
            <span>{item.secondaryLabel}</span>
          </a>
        )}
      </div>
    </article>
  );
}

export function ResourcesPage({ onNavigate, onScrollToAudit }: ResourcesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<ResourceCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);

  usePageSeo({
    title: '60+ Free AI Prompt Packs, Copywriting & Growth PDFs | 5Digital Vault',
    description:
      'Download 61+ free trending AI prompt packs, copywriting playbooks, CRAFT cheatsheets, e-commerce CRO guides, and the Instagram 100 Followers/Day PDF—instant free access.',
    path: '/resources/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: '5Digital Free AI Prompts & Growth PDF Vault',
      url: 'https://5digital.net/resources/',
      description:
        '61+ free downloadable PDF playbooks, AI prompt packs, copywriting frameworks, and growth cheatsheets.',
      numberOfItems: FREE_RESOURCES.length,
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: FREE_RESOURCES.length,
        itemListElement: FREE_RESOURCES.slice(0, 10).map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'DigitalDocument',
            name: item.title,
            encodingFormat: 'application/pdf',
            url: `https://5digital.net${item.downloadUrl}`,
            isAccessibleForFree: true,
          },
        })),
      },
    },
  });

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: FREE_RESOURCES.length };
    for (const item of FREE_RESOURCES) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredResources = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FREE_RESOURCES.filter((item) => {
      const matchesCat =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.hookHeadline.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q) ||
        item.seoKeywords.some((k) => k.includes(q));
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const displayedResources = useMemo(() => {
    if (selectedCategory !== 'All' || searchQuery.trim()) {
      return filteredResources;
    }
    return filteredResources.slice(0, visibleCount);
  }, [filteredResources, selectedCategory, searchQuery, visibleCount]);

  const remainingCount = filteredResources.length - displayedResources.length;
  const featuredGuide = FREE_RESOURCES[0];

  return (
    <>
      {/* HERO / STOREFRONT BANNER */}
      <section className="border-b border-[#162259] bg-[#05092b] py-14 text-white lg:py-20">
        <div className="container-shell">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#2d3d85] bg-[#0a1347] px-3.5 py-1.5 font-mono text-[12px] font-medium text-[#93c5fd]">
                <FileText className="h-3.5 w-3.5 text-[#60a5fa]" aria-hidden="true" />
                <span>{FREE_RESOURCES.length} Free PDF Downloads · Instant Access · $0</span>
              </p>

              <h1 className="mt-5 font-[var(--font-display)] text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.1] tracking-[-0.025em] text-white">
                {FREE_RESOURCES.length}+ Free Viral AI Prompt Packs, Copywriting &amp; Growth PDFs
              </h1>

              <p className="mt-4 max-w-[56ch] text-[16px] leading-[1.65] text-[#cbd5e1]">
                Download battle-tested copywriting frameworks, CRAFT AI prompt
                cheatsheets, Midjourney/Flux visual recipes, and organic social
                playbooks—built for creators, e-commerce brands, and startups.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={featuredGuide.downloadUrl}
                  download={featuredGuide.downloadFilename}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[#2563eb] px-6 py-3 text-[14.5px] font-semibold text-white transition-colors duration-150 hover:bg-[#1d4ed8]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download: 100 Followers/Day Instagram PDF</span>
                </a>

                <button
                  type="button"
                  onClick={onScrollToAudit}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-[var(--radius-md)] border border-[#2d3d85] bg-[#0a1347] px-6 py-3 text-[14.5px] font-semibold text-white transition-colors duration-150 hover:border-[#60a5fa] hover:bg-[#101e63] cursor-pointer"
                >
                  Request Free 24-Hr Store Audit
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[#2d3d85] bg-[#0a1347] shadow-2xl">
                <img
                  src={featuredGuide.coverImage}
                  alt="How To Get 100 Followers a Day On Instagram — Free PDF Playbook Cover"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="flex items-center justify-between gap-4 border-t border-[#1e2d6b] px-5 py-3.5">
                  <div>
                    <div className="font-[var(--font-display)] text-[14px] font-semibold text-white">
                      {featuredGuide.title}
                    </div>
                    <div className="font-mono text-[11.5px] text-[#93c5fd]">
                      {featuredGuide.pagesOrSize} · Instant PDF
                    </div>
                  </div>
                  <span className="rounded-full bg-[#047857] px-3 py-1 font-mono text-[11.5px] font-bold text-white">
                    FREE
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* E-COMMERCE FILTER BAR & CATALOG GRID */}
      <section className="bg-[var(--color-canvas)] py-14 lg:py-20">
        <div className="container-shell">
          <div className="flex flex-col gap-4 rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-white p-4">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Resource categories">
                {RESOURCE_CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setSelectedCategory(category);
                        setVisibleCount(INITIAL_VISIBLE);
                      }}
                      className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors duration-150 cursor-pointer ${
                        isActive
                          ? 'bg-[var(--color-brand-navy)] text-white'
                          : 'bg-[var(--color-canvas)] text-[var(--color-ink-secondary)] hover:bg-[var(--color-brand-subtle)] hover:text-[var(--color-brand-cobalt)]'
                      }`}
                    >
                      {category} ({categoryCounts[category] || 0})
                    </button>
                  );
                })}
              </div>

              <div className="relative min-w-[250px] shrink-0">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-muted)]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search 61+ PDFs & prompts..."
                  aria-label="Search free resources"
                  className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] py-2 pl-9 pr-3 text-[13.5px] text-[var(--color-ink-primary)] placeholder:text-[var(--color-ink-muted)] focus:border-[var(--color-brand-cobalt)] focus:bg-white focus-visible:ring-2 focus-visible:ring-[var(--color-brand-ring)]"
                />
              </div>
            </div>
          </div>

          {displayedResources.length > 0 ? (
            <>
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {displayedResources.map((item) => (
                  <ResourceCard
                    key={item.id}
                    item={item}
                    onNavigate={onNavigate}
                  />
                ))}
              </div>

              {remainingCount > 0 && (
                <div className="mt-10 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 15)}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-white px-7 py-3 font-[var(--font-display)] text-[14.5px] font-semibold text-[var(--color-brand-navy)] transition-colors hover:border-[var(--color-brand-cobalt)] hover:text-[var(--color-brand-cobalt)] cursor-pointer"
                  >
                    <span>Load More Free PDFs ({remainingCount} remaining)</span>
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="mt-8 rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-white p-10 text-center">
              <p className="font-[var(--font-display)] text-[17px] font-semibold text-[var(--color-brand-navy)]">
                No resources matched “{searchQuery}”
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="mt-3 text-[14px] font-semibold text-[var(--color-brand-cobalt)] hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
