import { ShieldCheck } from 'lucide-react';
import {
  BRAND_INFO,
  MARKETS,
  SERVICES,
  TOP_NAV_LINKS,
  TRUST_BADGES,
  normalizePath,
} from '../config/navigation';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  currentPath: string;
  onNavigate: (href: string) => void;
}

export function Footer({ currentPath, onNavigate }: FooterProps) {
  const normalizedCurrent = normalizePath(currentPath);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className="border-t border-[var(--color-border-hairline)] bg-white text-[var(--color-ink-secondary)]">
      <div className="container-shell py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand Summary */}
          <div className="lg:col-span-4 lg:pr-6">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              aria-label="5Digital Home"
              className="inline-block -ml-1.5 rounded-[var(--radius-sm)]"
            >
              <BrandLogo size="footer" />
            </a>

            <p className="mt-5 max-w-[36ch] text-[14.5px] leading-[1.65] text-[var(--color-ink-secondary)]">
              {BRAND_INFO.footerSummary}
            </p>

            <p className="mt-4 max-w-[38ch] text-[12.5px] leading-[1.55] text-[var(--color-ink-muted)]">
              {BRAND_INFO.operatingRegion}
            </p>
          </div>

          {/* Column 2: Core Services */}
          <div className="lg:col-span-2">
            <h2 className="font-[var(--font-display)] text-[13.5px] font-semibold text-[var(--color-brand-navy)]">
              Core Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {SERVICES.map((service) => {
                const active = normalizePath(service.href) === normalizedCurrent;
                return (
                  <li key={service.slug}>
                    <a
                      href={service.href}
                      onClick={(e) => handleLinkClick(e, service.href)}
                      className={`inline-block transition-colors duration-150 ${
                        active
                          ? 'font-medium text-[var(--color-brand-cobalt)]'
                          : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-brand-navy)]'
                      }`}
                    >
                      {service.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 3: Regional Hubs + Pricing + Process */}
          <div className="lg:col-span-2">
            <h2 className="font-[var(--font-display)] text-[13.5px] font-semibold text-[var(--color-brand-navy)]">
              Regional Hubs
            </h2>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {MARKETS.map((market) => {
                const active = normalizePath(market.href) === normalizedCurrent;
                return (
                  <li key={market.slug}>
                    <a
                      href={market.href}
                      onClick={(e) => handleLinkClick(e, market.href)}
                      className={`inline-block transition-colors duration-150 ${
                        active
                          ? 'font-medium text-[var(--color-brand-cobalt)]'
                          : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-brand-navy)]'
                      }`}
                    >
                      {market.country}
                    </a>
                  </li>
                );
              })}
              <li className="pt-2 border-t border-[var(--color-border-hairline)]">
                <a
                  href={TOP_NAV_LINKS[0].href}
                  onClick={(e) => handleLinkClick(e, TOP_NAV_LINKS[0].href)}
                  className={`inline-block transition-colors duration-150 ${
                    normalizedCurrent === '/pricing/'
                      ? 'font-medium text-[var(--color-brand-cobalt)]'
                      : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-brand-navy)]'
                  }`}
                >
                  {TOP_NAV_LINKS[0].label}
                </a>
              </li>
              <li>
                <a
                  href={TOP_NAV_LINKS[1].href}
                  onClick={(e) => handleLinkClick(e, TOP_NAV_LINKS[1].href)}
                  className={`inline-block transition-colors duration-150 ${
                    normalizedCurrent === '/process/'
                      ? 'font-medium text-[var(--color-brand-cobalt)]'
                      : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-brand-navy)]'
                  }`}
                >
                  {TOP_NAV_LINKS[1].label}
                </a>
              </li>
              <li>
                <a
                  href={TOP_NAV_LINKS[2].href}
                  onClick={(e) => handleLinkClick(e, TOP_NAV_LINKS[2].href)}
                  className={`inline-block transition-colors duration-150 ${
                    normalizedCurrent === '/resources/'
                      ? 'font-medium text-[var(--color-brand-cobalt)]'
                      : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-brand-navy)]'
                  }`}
                >
                  {TOP_NAV_LINKS[2].label}
                </a>
              </li>
              <li>
                <a
                  href={TOP_NAV_LINKS[4].href}
                  onClick={(e) => handleLinkClick(e, TOP_NAV_LINKS[4].href)}
                  className={`inline-block transition-colors duration-150 ${
                    normalizedCurrent === '/sales-letter/'
                      ? 'font-medium text-[var(--color-brand-cobalt)]'
                      : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-brand-navy)]'
                  }`}
                >
                  {TOP_NAV_LINKS[4].label}
                </a>
              </li>
              <li>
                <a
                  href="/blog/"
                  onClick={(e) => handleLinkClick(e, '/blog/')}
                  className={`inline-block transition-colors duration-150 ${
                    normalizedCurrent.startsWith('/blog/')
                      ? 'font-medium text-[var(--color-brand-cobalt)]'
                      : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-brand-navy)]'
                  }`}
                >
                  Guides &amp; Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Remote Transparency & Trust Badges */}
          <div className="lg:col-span-4">
            <h2 className="font-[var(--font-display)] text-[13.5px] font-semibold text-[var(--color-brand-navy)]">
              Remote Transparency &amp; Trust
            </h2>
            <ul className="mt-4 divide-y divide-[var(--color-border-hairline)] rounded-[var(--radius-md)] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)]">
              {TRUST_BADGES.map((badge) => (
                <li key={badge.id} className="px-4 py-3">
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand-cobalt)]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-[var(--font-display)] text-[13px] font-semibold text-[var(--color-brand-navy)]">
                        {badge.title}
                      </p>
                      <p className="mt-0.5 text-[12px] leading-[1.45] text-[var(--color-ink-muted)]">
                        {badge.detail}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[var(--color-border-hairline)] bg-[var(--color-canvas)]">
        <div className="container-shell flex flex-col gap-3 py-5 text-[13px] text-[var(--color-ink-muted)] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <span>Copyright © {BRAND_INFO.copyrightYear} {BRAND_INFO.domain}</span>
            <span aria-hidden="true" className="text-[var(--color-border-strong)]">
              |
            </span>
            <a
              href="/privacy-policy/"
              onClick={(e) => handleLinkClick(e, '/privacy-policy/')}
              className="transition-colors hover:text-[var(--color-brand-navy)]"
            >
              Privacy Policy
            </a>
            <span aria-hidden="true" className="text-[var(--color-border-strong)]">
              |
            </span>
            <a
              href="/terms-of-service/"
              onClick={(e) => handleLinkClick(e, '/terms-of-service/')}
              className="transition-colors hover:text-[var(--color-brand-navy)]"
            >
              Terms of Service
            </a>
          </div>

          <a
            href={`mailto:${BRAND_INFO.email}`}
            className="font-mono text-[13px] font-medium text-[var(--color-brand-navy)] transition-colors hover:text-[var(--color-brand-cobalt)] whitespace-nowrap shrink-0"
          >
            {BRAND_INFO.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
