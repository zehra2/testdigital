import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { MARKETS, SERVICES, TOP_NAV_LINKS, normalizePath } from '../config/navigation';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  currentPath: string;
  onNavigate: (href: string) => void;
  onScrollToAudit: () => void;
}

type OpenDropdown = 'services' | 'markets' | null;

export function Header({ currentPath, onNavigate, onScrollToAudit }: HeaderProps) {
  const [openDropdown, setOpenDropdown] = useState<OpenDropdown>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<OpenDropdown>('services');
  const navRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const normalizedCurrent = normalizePath(currentPath);
  const isServiceActive = SERVICES.some((s) => normalizePath(s.href) === normalizedCurrent);
  const isMarketActive = MARKETS.some((m) => normalizePath(m.href) === normalizedCurrent);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
    }, 140);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
      clearCloseTimer();
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpenDropdown(null);
    setMobileOpen(false);
    onNavigate(href);
  };

  const handleAuditClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setOpenDropdown(null);
    setMobileOpen(false);
    onScrollToAudit();
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-[64px] lg:h-[72px] w-full border-b border-[var(--color-border-hairline)] bg-white/95 backdrop-blur-md">
        <div
          ref={navRef}
          className="container-shell flex h-full items-center justify-between gap-8"
        >
          {/* Zone 1: Single crisp geometric brand wordmark */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            aria-label="5Digital Home"
            className="inline-flex items-center -ml-1.5 rounded-[var(--radius-sm)] focus-visible:outline-offset-4 shrink-0"
          >
            <BrandLogo size="header" />
          </a>

          {/* Zone 2: Center Navigation (4 single-line items, zero pills) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => {
                clearCloseTimer();
                setOpenDropdown('services');
              }}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'services'}
                aria-haspopup="true"
                onClick={() =>
                  setOpenDropdown((prev) => (prev === 'services' ? null : 'services'))
                }
                className={`group inline-flex items-center gap-1.5 py-2 text-[14px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  openDropdown === 'services' || isServiceActive
                    ? 'text-[var(--color-brand-cobalt)]'
                    : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-brand-navy)]'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    openDropdown === 'services' ? 'rotate-180 text-[var(--color-brand-cobalt)]' : 'text-[var(--color-ink-muted)]'
                  }`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {openDropdown === 'services' && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-1/2 top-full pt-3 -translate-x-1/2 w-[640px]"
                  >
                    <div className="rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-white p-4 shadow-[var(--shadow-dropdown)]">
                      <div className="grid grid-cols-2 gap-1.5">
                        {SERVICES.map((service) => {
                          const active = normalizePath(service.href) === normalizedCurrent;
                          return (
                            <a
                              key={service.slug}
                              href={service.href}
                              onClick={(e) => handleLinkClick(e, service.href)}
                              className={`group block rounded-[var(--radius-md)] p-3.5 transition-colors duration-150 ${
                                active
                                  ? 'bg-[var(--color-brand-subtle)]'
                                  : 'hover:bg-[var(--color-canvas)]'
                              }`}
                            >
                              <div className="flex items-baseline justify-between gap-2">
                                <span
                                  className={`font-[var(--font-display)] text-[14px] font-semibold transition-colors ${
                                    active
                                      ? 'text-[var(--color-brand-cobalt)]'
                                      : 'text-[var(--color-brand-navy)] group-hover:text-[var(--color-brand-cobalt)]'
                                  }`}
                                >
                                  {service.label}
                                </span>
                                <span className="font-mono text-[11px] text-[var(--color-ink-muted)] tabular-nums whitespace-nowrap shrink-0">
                                  {service.sprintWindow}
                                </span>
                              </div>
                              <p className="mt-1 text-[12.5px] leading-[1.45] text-[var(--color-ink-muted)]">
                                {service.shortDesc}
                              </p>
                            </a>
                          );
                        })}
                      </div>

                      <div className="mt-3 flex items-center justify-between border-t border-[var(--color-border-hairline)] px-3.5 pt-3 text-[12.5px] text-[var(--color-ink-muted)]">
                        <span>Fixed-price scopes · 100% IP ownership · 4–12 day delivery</span>
                        <a
                          href="/pricing/"
                          onClick={(e) => handleLinkClick(e, '/pricing/')}
                          className="inline-flex items-center gap-1 font-medium text-[var(--color-brand-cobalt)] hover:text-[var(--color-brand-hover)] whitespace-nowrap shrink-0"
                        >
                          <span>View pricing</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Markets Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => {
                clearCloseTimer();
                setOpenDropdown('markets');
              }}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'markets'}
                aria-haspopup="true"
                onClick={() =>
                  setOpenDropdown((prev) => (prev === 'markets' ? null : 'markets'))
                }
                className={`group inline-flex items-center gap-1.5 py-2 text-[14px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  openDropdown === 'markets' || isMarketActive
                    ? 'text-[var(--color-brand-cobalt)]'
                    : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-brand-navy)]'
                }`}
              >
                <span>Markets</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    openDropdown === 'markets' ? 'rotate-180 text-[var(--color-brand-cobalt)]' : 'text-[var(--color-ink-muted)]'
                  }`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {openDropdown === 'markets' && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-1/2 top-full pt-3 -translate-x-1/2 w-[360px]"
                  >
                    <div className="rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-white p-3 shadow-[var(--shadow-dropdown)]">
                      <div className="flex flex-col gap-1">
                        {MARKETS.map((market) => {
                          const active = normalizePath(market.href) === normalizedCurrent;
                          return (
                            <a
                              key={market.slug}
                              href={market.href}
                              onClick={(e) => handleLinkClick(e, market.href)}
                              className={`group block rounded-[var(--radius-md)] p-3.5 transition-colors duration-150 ${
                                active
                                  ? 'bg-[var(--color-brand-subtle)]'
                                  : 'hover:bg-[var(--color-canvas)]'
                              }`}
                            >
                              <div className="flex items-baseline justify-between gap-2">
                                <span
                                  className={`font-[var(--font-display)] text-[14px] font-semibold transition-colors ${
                                    active
                                      ? 'text-[var(--color-brand-cobalt)]'
                                      : 'text-[var(--color-brand-navy)] group-hover:text-[var(--color-brand-cobalt)]'
                                  }`}
                                >
                                  {market.country}
                                </span>
                                <span className="font-mono text-[11px] text-[var(--color-ink-muted)] whitespace-nowrap shrink-0">
                                  {market.timezone}
                                </span>
                              </div>
                              <p className="mt-1 text-[12.5px] text-[var(--color-ink-muted)]">
                                {market.hubs} · {market.overlapWindow}
                              </p>
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Top Nav Links (Pricing, Process & Trust, Free Resources) */}
            {TOP_NAV_LINKS.map((link) => {
              const isActive = normalizedCurrent === normalizePath(link.href);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`relative py-2 text-[14px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[var(--color-brand-cobalt)] after:absolute after:inset-x-0 after:-bottom-[1px] after:h-[2px] after:bg-[var(--color-brand-cobalt)]'
                      : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-brand-navy)]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action CTA + Mobile Drawer Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#audit-form"
              onClick={handleAuditClick}
              className="hidden lg:inline-flex items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-brand-cobalt)] px-4 py-2.5 text-[13.5px] font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-brand-hover)] whitespace-nowrap shrink-0"
            >
              Get Free 24-Hr Audit
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border-hairline)] text-[var(--color-brand-navy)] hover:bg-[var(--color-canvas)] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div
            id="mobile-navigation-drawer"
            className="fixed inset-0 z-50 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#05092b]/35 backdrop-blur-[2px]"
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-y-0 right-0 flex w-full max-w-[360px] flex-col bg-white shadow-2xl"
            >
              <div className="flex h-[64px] items-center justify-between border-b border-[var(--color-border-hairline)] px-5">
                <a
                  href="/"
                  onClick={(e) => handleLinkClick(e, '/')}
                  aria-label="5Digital Home"
                  className="-ml-1.5"
                >
                  <BrandLogo size="header" />
                </a>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border-hairline)] text-[var(--color-brand-navy)] hover:bg-[var(--color-canvas)] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-5">
                {/* Services Accordion */}
                <div className="border-b border-[var(--color-border-hairline)] pb-3">
                  <button
                    type="button"
                    aria-expanded={mobileAccordion === 'services'}
                    onClick={() =>
                      setMobileAccordion((prev) =>
                        prev === 'services' ? null : 'services'
                      )
                    }
                    className="flex min-h-[44px] w-full items-center justify-between text-left font-[var(--font-display)] text-[15px] font-semibold text-[var(--color-brand-navy)] cursor-pointer"
                  >
                    <span>Services</span>
                    <ChevronDown
                      className={`h-4 w-4 text-[var(--color-ink-muted)] transition-transform duration-150 ${
                        mobileAccordion === 'services' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {mobileAccordion === 'services' && (
                    <div className="mt-1 flex flex-col gap-1 pb-2">
                      {SERVICES.map((service) => {
                        const active = normalizePath(service.href) === normalizedCurrent;
                        return (
                          <a
                            key={service.slug}
                            href={service.href}
                            onClick={(e) => handleLinkClick(e, service.href)}
                            className={`flex min-h-[44px] items-center justify-between rounded-[var(--radius-sm)] px-3 py-2 text-[14px] transition-colors ${
                              active
                                ? 'bg-[var(--color-brand-subtle)] font-semibold text-[var(--color-brand-cobalt)]'
                                : 'text-[var(--color-ink-secondary)] hover:bg-[var(--color-canvas)]'
                            }`}
                          >
                            <span>{service.label}</span>
                            <span className="font-mono text-[11px] text-[var(--color-ink-muted)] tabular-nums">
                              {service.sprintWindow}
                            </span>
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Markets Accordion */}
                <div className="border-b border-[var(--color-border-hairline)] py-3">
                  <button
                    type="button"
                    aria-expanded={mobileAccordion === 'markets'}
                    onClick={() =>
                      setMobileAccordion((prev) => (prev === 'markets' ? null : 'markets'))
                    }
                    className="flex min-h-[44px] w-full items-center justify-between text-left font-[var(--font-display)] text-[15px] font-semibold text-[var(--color-brand-navy)] cursor-pointer"
                  >
                    <span>Markets</span>
                    <ChevronDown
                      className={`h-4 w-4 text-[var(--color-ink-muted)] transition-transform duration-150 ${
                        mobileAccordion === 'markets' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {mobileAccordion === 'markets' && (
                    <div className="mt-1 flex flex-col gap-1 pb-2">
                      {MARKETS.map((market) => {
                        const active = normalizePath(market.href) === normalizedCurrent;
                        return (
                          <a
                            key={market.slug}
                            href={market.href}
                            onClick={(e) => handleLinkClick(e, market.href)}
                            className={`flex min-h-[44px] items-center justify-between rounded-[var(--radius-sm)] px-3 py-2 text-[14px] transition-colors ${
                              active
                                ? 'bg-[var(--color-brand-subtle)] font-semibold text-[var(--color-brand-cobalt)]'
                                : 'text-[var(--color-ink-secondary)] hover:bg-[var(--color-canvas)]'
                            }`}
                          >
                            <span>{market.country}</span>
                            <span className="font-mono text-[11px] text-[var(--color-ink-muted)]">
                              {market.timezone}
                            </span>
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Direct Links */}
                <div className="flex flex-col border-b border-[var(--color-border-hairline)] py-2">
                  {TOP_NAV_LINKS.map((link) => {
                    const isActive = normalizedCurrent === normalizePath(link.href);
                    return (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={(e) => handleLinkClick(e, link.href)}
                        className={`flex min-h-[44px] items-center font-[var(--font-display)] text-[15px] font-semibold transition-colors ${
                          isActive
                            ? 'text-[var(--color-brand-cobalt)]'
                            : 'text-[var(--color-brand-navy)]'
                        }`}
                      >
                        {link.label}
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-5">
                <a
                  href="#audit-form"
                  onClick={handleAuditClick}
                  className="flex min-h-[46px] w-full items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-brand-cobalt)] px-4 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[var(--color-brand-hover)]"
                >
                  Get Free 24-Hr Audit
                </a>
                <p className="mt-3 text-center text-[12px] text-[var(--color-ink-muted)]">
                  50/50 Milestone Escrow · Mutual NDA Ready
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
