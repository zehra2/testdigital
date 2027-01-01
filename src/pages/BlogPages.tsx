import { useMemo } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Download } from 'lucide-react';
import { BLOG_ARTICLES, type BlogArticleMeta } from '../data/blogArticles';
import { CASE_STUDIES_DATA } from '../data/caseStudiesData';
import { usePageSeo } from '../hooks/usePageSeo';

interface BlogRouteProps {
  onNavigate: (href: string) => void;
  onScrollToAudit: () => void;
}

export function BlogIndexPage({ onNavigate }: BlogRouteProps) {
  usePageSeo({
    title: 'Engineering, SEO & AI Automation Guides for European SMEs | 5Digital Blog',
    description:
      'Transparent, human-edited guides on small business website pricing, n8n workflow automation, and lean SaaS MVP validation from 5Digital engineers.',
    path: '/blog/',
  });

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="container-shell">
        <div className="max-w-3xl">
          <p className="font-mono text-[13px] font-medium text-[var(--color-brand-cobalt)]">
            5Digital Editorial &amp; Engineering Notes
          </p>
          <h1 className="mt-3 font-[var(--font-display)] text-[clamp(2.1rem,4vw,3.25rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--color-brand-navy)]">
            Transparent Guides on Web Costs, n8n Automation &amp; Lean MVPs
          </h1>
          <p className="mt-4 text-[16px] leading-[1.65] text-[var(--color-ink-secondary)]">
            Human-edited engineering playbooks written for European SME owners,
            operations leads, and startup founders evaluating fixed-price software sprints.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {BLOG_ARTICLES.map((article) => (
            <article
              key={article.slug}
              className="flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-6 sm:p-7 transition-colors hover:border-[var(--color-brand-cobalt)] hover:bg-white"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-[var(--color-ink-muted)]">
                  <span>{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.publishedDate}</span>
                </div>

                <h2 className="mt-3.5 font-[var(--font-display)] text-[20px] font-bold leading-[1.3] text-[var(--color-brand-navy)]">
                  <a
                    href={article.href}
                    onClick={(e) => handleLink(e, article.href)}
                    className="hover:text-[var(--color-brand-cobalt)] transition-colors"
                  >
                    {article.h1}
                  </a>
                </h2>

                <p className="mt-3 text-[14.5px] leading-[1.6] text-[var(--color-ink-secondary)]">
                  {article.excerpt}
                </p>
              </div>

              <div className="mt-6 border-t border-[var(--color-border-hairline)] pt-4">
                <a
                  href={article.href}
                  onClick={(e) => handleLink(e, article.href)}
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--color-brand-cobalt)] hover:text-[var(--color-brand-hover)]"
                >
                  <span>Read full guide</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BlogArticlePage({
  article,
  onNavigate,
  onScrollToAudit,
}: BlogRouteProps & { article: BlogArticleMeta }) {
  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: article.h1,
      description: article.metaDescription,
      datePublished: article.publishedIso,
      dateModified: article.publishedIso,
      mainEntityOfPage: `https://5digital.net${article.href}`,
      author: {
        '@type': 'Organization',
        name: '5Digital Engineering Team',
        url: 'https://5digital.net/',
      },
      publisher: {
        '@type': 'Organization',
        name: '5Digital',
        url: 'https://5digital.net/',
      },
    }),
    [article]
  );

  usePageSeo({
    title: article.metaTitle,
    description: article.metaDescription,
    path: article.href,
    jsonLd,
  });

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  const otherArticles = BLOG_ARTICLES.filter((item) => item.slug !== article.slug);
  const matchedCaseStudy = CASE_STUDIES_DATA.find((cs) => cs.slug === article.slug);

  return (
    <article className="bg-white py-14 lg:py-20">
      <div className="container-shell max-w-3xl">
        {/* Breadcrumb & Meta */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-[13px] text-[var(--color-ink-muted)]">
          <a
            href="/blog/"
            onClick={(e) => handleLink(e, '/blog/')}
            className="inline-flex items-center gap-1.5 font-medium text-[var(--color-brand-cobalt)] hover:text-[var(--color-brand-hover)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All guides</span>
          </a>
          <div className="flex items-center gap-2">
            <span>{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedDate}</span>
          </div>
        </div>

        {/* H1 */}
        <h1 className="mt-6 font-[var(--font-display)] text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[var(--color-brand-navy)]">
          {article.h1}
        </h1>

        {/* Article Body */}
        <div className="mt-8 space-y-6 border-t border-[var(--color-border-hairline)] pt-8 text-[16px] leading-[1.75] text-[var(--color-ink-secondary)]">
          {article.slug === 'how-much-does-small-business-website-cost' && (
            <>
              <p>
                If you ask three different web providers for a quote on a five-page company
                website, you will likely receive three wildly different numbers:{' '}
                <strong className="font-semibold text-[var(--color-brand-navy)]">$150</strong>,{' '}
                <strong className="font-semibold text-[var(--color-brand-navy)]">$450</strong>, and{' '}
                <strong className="font-semibold text-[var(--color-brand-navy)]">$4,500</strong>.
              </p>
              <p>
                For small business owners in Ireland, the Netherlands, and across Europe,
                understanding why that gap exists is the difference between overpaying for
                agency overhead and investing in a site that actually generates leads.
              </p>

              <h2 className="pt-3 font-[var(--font-display)] text-[24px] font-bold text-[var(--color-brand-navy)]">
                The 3 Pricing Tiers of Business Websites
              </h2>

              <div className="overflow-x-auto rounded-[var(--radius-md)] border border-[var(--color-border-hairline)]">
                <table className="w-full min-w-[600px] border-collapse text-left text-[14px]">
                  <thead className="border-b border-[var(--color-border-hairline)] bg-[var(--color-canvas)] font-semibold text-[var(--color-brand-navy)]">
                    <tr>
                      <th className="px-4 py-3">Build Approach</th>
                      <th className="px-4 py-3">Typical Cost</th>
                      <th className="px-4 py-3">Best For</th>
                      <th className="px-4 py-3">Hidden Trade-Offs</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--color-border-hairline)]">
                    <tr>
                      <td className="px-4 py-3.5 font-semibold text-[var(--color-brand-navy)]">
                        DIY Website Builders (Wix, Squarespace)
                      </td>
                      <td className="px-4 py-3.5 font-mono text-[13px] tabular-nums">
                        $20–$40/month + your time
                      </td>
                      <td className="px-4 py-3.5">
                        Hobbyists and solo freelancers testing an idea
                      </td>
                      <td className="px-4 py-3.5 text-[var(--color-ink-muted)]">
                        Slow mobile page speeds, generic templates, steep learning curve
                        for technical SEO
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 font-semibold text-[var(--color-brand-navy)]">
                        Traditional Local Agencies
                      </td>
                      <td className="px-4 py-3.5 font-mono text-[13px] tabular-nums">
                        €2,500–€8,000+ ($2,700–$8,500)
                      </td>
                      <td className="px-4 py-3.5">
                        Funded companies needing custom branding workshops
                      </td>
                      <td className="px-4 py-3.5 text-[var(--color-ink-muted)]">
                        High office overhead, 6–12 week timelines, costly monthly
                        maintenance retainers
                      </td>
                    </tr>
                    <tr className="bg-[var(--color-brand-subtle)]/50">
                      <td className="px-4 py-3.5 font-semibold text-[var(--color-brand-navy)]">
                        Productized Remote Sprints
                      </td>
                      <td className="px-4 py-3.5 font-mono text-[13px] font-semibold text-[var(--color-brand-navy)] tabular-nums">
                        $199–$499 one-time
                      </td>
                      <td className="px-4 py-3.5">
                        SMEs, consultants, and service firms needing fast ROI
                      </td>
                      <td className="px-4 py-3.5">
                        Requires clear upfront scope and client-supplied raw business info
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2 className="pt-3 font-[var(--font-display)] text-[24px] font-bold text-[var(--color-brand-navy)]">
                What Actually Drives Website Development Costs?
              </h2>
              <ol className="list-decimal space-y-3 pl-5">
                <li>
                  <strong className="font-semibold text-[var(--color-brand-navy)]">
                    Page Count and Custom Layouts:
                  </strong>{' '}
                  A single high-converting landing page takes 4 to 6 days to design, code,
                  and test. A complete five-page SME website (Home, About, Services, Blog,
                  Contact) with custom mobile responsiveness typically requires 8 to 12
                  days of focused engineering.
                </li>
                <li>
                  <strong className="font-semibold text-[var(--color-brand-navy)]">
                    CMS vs. Custom Stack:
                  </strong>{' '}
                  WordPress remains ideal when non-technical staff need to publish blog
                  posts easily. Modern static frameworks like Next.js deliver superior Core
                  Web Vitals (&lt;1.2-second load times) for service companies focused
                  purely on speed and conversion.
                </li>
                <li>
                  <strong className="font-semibold text-[var(--color-brand-navy)]">
                    Technical On-Page SEO:
                  </strong>{' '}
                  Many low-cost builds skip semantic HTML headings, XML sitemaps, schema
                  markup, and image compression—leaving your site invisible on Google.
                </li>
              </ol>

              <h2 className="pt-3 font-[var(--font-display)] text-[24px] font-bold text-[var(--color-brand-navy)]">
                Ongoing Costs You Should Expect Separate From Development
              </h2>
              <p>
                Regardless of who builds your site, always keep ownership of your recurring
                infrastructure bills:
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong className="font-semibold text-[var(--color-brand-navy)]">
                    Domain Name:
                  </strong>{' '}
                  $12–$20 per year.
                </li>
                <li>
                  <strong className="font-semibold text-[var(--color-brand-navy)]">
                    Reliable Cloud Hosting:
                  </strong>{' '}
                  $8–$25 per month.
                </li>
                <li>
                  <strong className="font-semibold text-[var(--color-brand-navy)]">
                    Third-Party APIs or Paid Plugins:
                  </strong>{' '}
                  $0–$30 per month depending on booking or CRM tools.
                </li>
              </ul>

              <div className="mt-8 rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-6">
                <p className="font-[var(--font-display)] text-[16px] font-semibold text-[var(--color-brand-navy)]">
                  Not sure if your current site is costing you leads?
                </p>
                <p className="mt-1.5 text-[14.5px]">
                  Request our{' '}
                  <a
                    href="#audit-form"
                    onClick={(e) => {
                      e.preventDefault();
                      onScrollToAudit();
                    }}
                    className="font-semibold text-[var(--color-brand-cobalt)] underline underline-offset-2 hover:text-[var(--color-brand-hover)]"
                  >
                    Free 24-Hour 5-Point Technical &amp; SEO Website Audit
                  </a>{' '}
                  or compare our fixed-scope{' '}
                  <a
                    href="/web-development/"
                    onClick={(e) => handleLink(e, '/web-development/')}
                    className="font-semibold text-[var(--color-brand-cobalt)] underline underline-offset-2 hover:text-[var(--color-brand-hover)]"
                  >
                    Web Development Packages
                  </a>
                  .
                </p>
              </div>
            </>
          )}

          {article.slug === 'what-is-n8n-workflow-automation-for-business' && (
            <>
              <p>
                Most growing businesses lose five to ten hours every week moving data
                manually between disconnected tools—copying website inquiries into
                spreadsheets, drafting repetitive follow-up emails, and updating CRM deals
                by hand.
              </p>
              <p>
                <strong className="font-semibold text-[var(--color-brand-navy)]">n8n</strong>{' '}
                is a fair-code workflow automation platform that connects your apps,
                databases, and AI models into automated pipelines—without the steep
                per-task pricing penalties of legacy tools like Zapier.
              </p>

              <h2 className="pt-3 font-[var(--font-display)] text-[24px] font-bold text-[var(--color-brand-navy)]">
                Why Growing SMEs Choose n8n Over Traditional Automation Tools
              </h2>
              <ol className="list-decimal space-y-3 pl-5">
                <li>
                  <strong className="font-semibold text-[var(--color-brand-navy)]">
                    Predictable Scaling Costs:
                  </strong>{' '}
                  Traditional platforms charge per individual action step. A single complex
                  workflow with AI data enrichment can burn through thousands of paid
                  “tasks” in days. n8n charges per workflow execution (or runs on your own
                  private cloud server), keeping monthly overhead flat.
                </li>
                <li>
                  <strong className="font-semibold text-[var(--color-brand-navy)]">
                    Native AI Agent Capabilities:
                  </strong>{' '}
                  n8n includes built-in nodes for OpenAI, Anthropic, and vector databases,
                  allowing businesses to parse incoming emails, qualify leads, and draft
                  responses using your proprietary company documents.
                </li>
                <li>
                  <strong className="font-semibold text-[var(--color-brand-navy)]">
                    Data Privacy &amp; GDPR Control:
                  </strong>{' '}
                  Because n8n can be self-hosted on European cloud servers (such as Hetzner
                  or DigitalOcean Frankfurt/Amsterdam), sensitive customer data never
                  leaves EU jurisdiction.
                </li>
              </ol>

              <h2 className="pt-3 font-[var(--font-display)] text-[24px] font-bold text-[var(--color-brand-navy)]">
                3 Practical n8n Workflows You Can Deploy This Week
              </h2>

              <h3 className="pt-1 font-[var(--font-display)] text-[19px] font-semibold text-[var(--color-brand-navy)]">
                1. Instant Inbound Lead Qualification &amp; Routing
              </h3>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  <strong className="font-semibold text-[var(--color-brand-navy)]">Trigger:</strong>{' '}
                  A visitor submits a quote request on your website.
                </li>
                <li>
                  <strong className="font-semibold text-[var(--color-brand-navy)]">Automation:</strong>{' '}
                  n8n captures the webhook, uses AI to summarize the prospect’s project
                  scope, creates a deal in HubSpot or Pipedrive, and sends an instant alert
                  to your team on Slack or WhatsApp.
                </li>
                <li>
                  <strong className="font-semibold text-[var(--color-brand-navy)]">Result:</strong>{' '}
                  Response times drop from hours to under 60 seconds.
                </li>
              </ul>

              <h3 className="pt-1 font-[var(--font-display)] text-[19px] font-semibold text-[var(--color-brand-navy)]">
                2. Automated Invoice &amp; Payment Reconciliation
              </h3>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  <strong className="font-semibold text-[var(--color-brand-navy)]">Trigger:</strong>{' '}
                  A client pays an invoice via Stripe.
                </li>
                <li>
                  <strong className="font-semibold text-[var(--color-brand-navy)]">Automation:</strong>{' '}
                  n8n logs the transaction in Google Sheets or Xero, generates a receipt
                  folder in Google Drive, and triggers an onboarding welcome email.
                </li>
              </ul>

              <h3 className="pt-1 font-[var(--font-display)] text-[19px] font-semibold text-[var(--color-brand-navy)]">
                3. Grounded Customer Support Triage
              </h3>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  <strong className="font-semibold text-[var(--color-brand-navy)]">Trigger:</strong>{' '}
                  A customer asks a question via web chat or email.
                </li>
                <li>
                  <strong className="font-semibold text-[var(--color-brand-navy)]">Automation:</strong>{' '}
                  An AI agent searches your approved FAQ and pricing documentation, drafts
                  an accurate response, and escalates complex edge cases to a human
                  manager.
                </li>
              </ul>

              <div className="mt-8 rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-6">
                <p className="font-[var(--font-display)] text-[16px] font-semibold text-[var(--color-brand-navy)]">
                  Want to automate repetitive admin work in under a week?
                </p>
                <p className="mt-1.5 text-[14.5px]">
                  Explore our fixed-price{' '}
                  <a
                    href="/ai-automation/"
                    onClick={(e) => handleLink(e, '/ai-automation/')}
                    className="font-semibold text-[var(--color-brand-cobalt)] underline underline-offset-2 hover:text-[var(--color-brand-hover)]"
                  >
                    AI &amp; n8n Workflow Automation Sprints
                  </a>{' '}
                  starting at $149, or request a{' '}
                  <a
                    href="#audit-form"
                    onClick={(e) => {
                      e.preventDefault();
                      onScrollToAudit();
                    }}
                    className="font-semibold text-[var(--color-brand-cobalt)] underline underline-offset-2 hover:text-[var(--color-brand-hover)]"
                  >
                    free 24-hour audit
                  </a>
                  .
                </p>
              </div>
            </>
          )}

          {article.slug === 'how-much-does-saas-mvp-development-cost' && (
            <>
              <p>
                One of the costliest mistakes first-time software founders make is spending
                €25,000+ building a full-featured application before a single customer has
                validated the core problem.
              </p>
              <p>
                In 2026, modern low-code backends, component libraries, and AI-assisted
                development allow founders to split validation into two lean, affordable
                stages before committing major capital.
              </p>

              <h2 className="pt-3 font-[var(--font-display)] text-[24px] font-bold text-[var(--color-brand-navy)]">
                Stage 1: The Investor-Ready Clickable Prototype ($200–$350)
              </h2>
              <p>
                Before writing production backend code, you need visual proof of how your
                product works.
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong className="font-semibold text-[var(--color-brand-navy)]">
                    What You Get:
                  </strong>{' '}
                  6 to 8 interactive, high-fidelity Figma screens covering user onboarding,
                  the core dashboard, and primary user flows—paired with a clean database
                  schema blueprint.
                </li>
                <li>
                  <strong className="font-semibold text-[var(--color-brand-navy)]">
                    Why It Matters:
                  </strong>{' '}
                  You can put a realistic clickable product in front of 20 target buyers or
                  angel investors in 5 to 7 days and collect real feedback before paying
                  for engineering.
                </li>
              </ul>

              <h2 className="pt-3 font-[var(--font-display)] text-[24px] font-bold text-[var(--color-brand-navy)]">
                Stage 2: The Single-Feature Micro-SaaS MVP ($450–$1,500)
              </h2>
              <p>
                Once users validate your prototype, strip away every secondary feature
                (team roles, complex analytics, custom settings) and build only the{' '}
                <strong className="font-semibold text-[var(--color-brand-navy)]">
                  single utility
                </strong>{' '}
                users will pay for.
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong className="font-semibold text-[var(--color-brand-navy)]">
                    Core Stack:
                  </strong>{' '}
                  Next.js frontend, Supabase or Firebase authentication, one core API
                  integration (such as OpenAI or a data scraper), and a Stripe checkout
                  link.
                </li>
                <li>
                  <strong className="font-semibold text-[var(--color-brand-navy)]">
                    Timeline:
                  </strong>{' '}
                  10 to 14 days from specification to live deployment.
                </li>
              </ul>

              <h2 className="pt-3 font-[var(--font-display)] text-[24px] font-bold text-[var(--color-brand-navy)]">
                What Should Wait Until After Your First 10 Paying Users?
              </h2>
              <p>
                To keep your initial launch fast and under budget, defer these features to
                Version 2:
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Multi-tenant enterprise permissions and SSO.</li>
                <li>Native iOS and Android mobile apps (start with a responsive web app).</li>
                <li>
                  Custom-built billing portals (use Stripe’s hosted customer portal
                  instead).
                </li>
              </ul>

              <div className="mt-8 rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-6">
                <p className="font-[var(--font-display)] text-[16px] font-semibold text-[var(--color-brand-navy)]">
                  Have a software idea you want to test without agency bloat?
                </p>
                <p className="mt-1.5 text-[14.5px]">
                  See our fixed-scope{' '}
                  <a
                    href="/saas-mvp-development/"
                    onClick={(e) => handleLink(e, '/saas-mvp-development/')}
                    className="font-semibold text-[var(--color-brand-cobalt)] underline underline-offset-2 hover:text-[var(--color-brand-hover)]"
                  >
                    SaaS MVP &amp; Rapid Prototyping Sprints
                  </a>{' '}
                  starting at $249, or jump straight to our{' '}
                  <a
                    href="#audit-form"
                    onClick={(e) => {
                      e.preventDefault();
                      onScrollToAudit();
                    }}
                    className="font-semibold text-[var(--color-brand-cobalt)] underline underline-offset-2 hover:text-[var(--color-brand-hover)]"
                  >
                    free 24-hour technical review
                  </a>
                  .
                </p>
              </div>
            </>
          )}

          {article.slug === '90-plus-powerful-hashtag-sets-instagram-growth' && (
            <>
              <p>
                Most creators and e-commerce brands copy the same 10 mega-hashtags—like{' '}
                <code className="font-mono text-[14px] text-[var(--color-brand-navy)]">#fitness</code>{' '}
                or{' '}
                <code className="font-mono text-[14px] text-[var(--color-brand-navy)]">#motivation</code>
                —onto every post and wonder why their reach flatlines after 20 minutes.
              </p>
              <p>
                When a tag has 50M+ posts, your content is buried in seconds. Based on our
                organic growth research across Fitness, Yoga/Meditation, and Mindset pages,
                pairing <strong className="font-semibold text-[var(--color-brand-navy)]">90 rotating niche hashtag sets</strong>{' '}
                with Instagram’s 100K–1M volume sweet spot keeps your posts ranking in
                topic feeds for days instead of minutes.
              </p>

              <h2 className="pt-3 font-[var(--font-display)] text-[24px] font-bold text-[var(--color-brand-navy)]">
                5Digital Research: The 3-Tier Hashtag Formula
              </h2>
              <ul className="list-disc space-y-2.5 pl-5">
                <li>
                  <strong className="text-[var(--color-brand-navy)]">3–5 Broad Discovery Tags (1M+ posts):</strong>{' '}
                  Signals your top-level category (e.g., <code className="font-mono text-[13px]">#fitnessmotivation</code>, <code className="font-mono text-[13px]">#yogainspiration</code>).
                </li>
                <li>
                  <strong className="text-[var(--color-brand-navy)]">10–12 Sweet-Spot Tags (100K–1M posts):</strong>{' '}
                  High enough search volume to bring daily eyeballs, low enough competition that strong engagement holds top slots.
                </li>
                <li>
                  <strong className="text-[var(--color-brand-navy)]">5–8 Micro-Community Tags (10K–100K posts):</strong>{' '}
                  Laser-targeted intent (e.g., <code className="font-mono text-[13px]">#calisthenics</code>, <code className="font-mono text-[13px]">#guidedmeditation</code>, <code className="font-mono text-[13px]">#entrepreneurmindset</code>).
                </li>
                <li>
                  <strong className="text-[var(--color-brand-navy)]">Rotate Every 3–4 Posts:</strong>{' '}
                  Never paste the exact same block twice in a row—rotating across 90 curated sets prevents repetitive-tag throttling.
                </li>
              </ul>

              <h2 className="pt-3 font-[var(--font-display)] text-[24px] font-bold text-[var(--color-brand-navy)]">
                Sample Copy-Paste Hashtag Sets (From the 90+ Vault)
              </h2>
              <div className="space-y-4">
                <div className="rounded-[var(--radius-md)] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-4">
                  <p className="font-mono text-[12px] font-semibold text-[var(--color-brand-cobalt)]">
                    Fitness &amp; Gym (Sample Set)
                  </p>
                  <p className="mt-1.5 font-mono text-[13px] leading-[1.6] text-[var(--color-brand-navy)]">
                    #fitness #fitnessmotivation #fitnessjourney #gymlife #gymworkout #strength #shredded #fitfam #bodybuilding #fitnesstips #calisthenics #coreworkout #fitspo #training #getstrong
                  </p>
                </div>
                <div className="rounded-[var(--radius-md)] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-4">
                  <p className="font-mono text-[12px] font-semibold text-[var(--color-brand-cobalt)]">
                    Meditation &amp; Yoga (Sample Set)
                  </p>
                  <p className="mt-1.5 font-mono text-[13px] leading-[1.6] text-[var(--color-brand-navy)]">
                    #yoga #yogainspiration #meditation #mindfulness #yogapractice #yogaeveryday #yogacommunity #innerpeace #breathwork #selfcare #healing #wellness #calm #gratitude #asana
                  </p>
                </div>
                <div className="rounded-[var(--radius-md)] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-4">
                  <p className="font-mono text-[12px] font-semibold text-[var(--color-brand-cobalt)]">
                    Mindset &amp; Entrepreneurs (Sample Set)
                  </p>
                  <p className="mt-1.5 font-mono text-[13px] leading-[1.6] text-[var(--color-brand-navy)]">
                    #growthmindset #entrepreneurmindset #businessmindset #startup #successtips #mindsetmatters #buildinpublic #leadership #productivity #founderlife #dailyquotes #focus
                  </p>
                </div>
              </div>

              <div className="mt-8 rounded-[var(--radius-lg)] border border-[var(--color-brand-cobalt)]/30 bg-[var(--color-brand-subtle)]/50 p-6">
                <p className="font-[var(--font-display)] text-[17px] font-bold text-[var(--color-brand-navy)]">
                  Download All 90+ Powerful Hashtag Sets (Free PDF)
                </p>
                <p className="mt-1.5 text-[14.5px] text-[var(--color-ink-secondary)]">
                  Get all 31 Fitness sets, 27 Meditation &amp; Yoga sets, and 32 Mindset sets plus our posting-time checklist in one free PDF—or browse 62+ free playbooks in our{' '}
                  <a
                    href="/resources/"
                    onClick={(e) => handleLink(e, '/resources/')}
                    className="font-semibold text-[var(--color-brand-cobalt)] underline underline-offset-2"
                  >
                    Free Resource Vault
                  </a>
                  .
                </p>
                <div className="mt-4">
                  <a
                    href="/downloads/90-plus-powerful-hashtag-sets-instagram-growth.pdf"
                    download="90-Plus-Powerful-Hashtag-Sets-Instagram-Growth.pdf"
                    className="inline-flex min-h-[42px] items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-brand-cobalt)] px-5 py-2 text-[14px] font-semibold text-white transition-colors hover:bg-[var(--color-brand-hover)]"
                  >
                    Download 90+ Hashtag Sets PDF ($0)
                  </a>
                </div>
              </div>
            </>
          )}

          {article.slug === 'how-to-get-100-followers-a-day-on-instagram' && (
            <>
              <p>
                Growing an Instagram account organically to 100+ new targeted followers a day
                is rarely about posting more often—it is about{' '}
                <strong className="font-semibold text-[var(--color-brand-navy)]">
                  what your feed makes people feel in the first 2 seconds
                </strong>
                .
              </p>

              <h2 className="pt-3 font-[var(--font-display)] text-[24px] font-bold text-[var(--color-brand-navy)]">
                The 4 Pillars of Daily Organic Growth
              </h2>
              <ol className="list-decimal space-y-2.5 pl-5">
                <li>
                  <strong className="text-[var(--color-brand-navy)]">Sell the Transformation, Not Just the SKU:</strong>{' '}
                  Visual platforms reward aspirational storytelling. Show the outcome, lifestyle, or workflow win before pitching features.
                </li>
                <li>
                  <strong className="text-[var(--color-brand-navy)]">Maximize Vertical Feed Real Estate:</strong>{' '}
                  Post in 4:5 portrait or 9:16 Reels format so your post occupies the full mobile viewport and earns longer dwell time.
                </li>
                <li>
                  <strong className="text-[var(--color-brand-navy)]">Hit Peak Timing &amp; Cadence:</strong>{' '}
                  Publish 1–3x/day between 10:00 AM–3:00 PM local time or 6:00 PM GMT for international EU/UK/US audiences.
                </li>
                <li>
                  <strong className="text-[var(--color-brand-navy)]">Run a Daily 20-Account Engagement Loop:</strong>{' '}
                  Leave thoughtful comments on 20 relevant niche accounts daily, use Stories/Live notifications, and collaborate on creator swaps.
                </li>
              </ol>

              <div className="mt-8 rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-6">
                <p className="font-[var(--font-display)] text-[17px] font-bold text-[var(--color-brand-navy)]">
                  Get the Full 12-Page Instagram Growth Playbook (Free PDF)
                </p>
                <p className="mt-1.5 text-[14.5px]">
                  Includes visual editing workflows, 45+ profitable niches, and our hashtag sweet-spot checklist.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href="/downloads/how-to-get-100-followers-a-day-on-instagram.pdf"
                    download="How-To-Get-100-Followers-a-Day-On-Instagram.pdf"
                    className="inline-flex min-h-[42px] items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-brand-cobalt)] px-5 py-2 text-[14px] font-semibold text-white transition-colors hover:bg-[var(--color-brand-hover)]"
                  >
                    Download Free 12-Page PDF
                  </a>
                  <a
                    href="/resources/"
                    onClick={(e) => handleLink(e, '/resources/')}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-white px-5 py-2 text-[14px] font-semibold text-[var(--color-brand-navy)] hover:border-[var(--color-brand-cobalt)]"
                  >
                    Browse All 62+ Free Resources
                  </a>
                </div>
              </div>
            </>
          )}

          {article.slug === 'free-ai-prompts-copywriting-ecommerce-n8n' && (
            <>
              <p>
                Generic one-line prompts produce generic, robotic copy. Whether you are
                writing a Shopify product page, a Meta ad hook, or an n8n lead-routing
                classifier, structure is what separates usable output from fluff.
              </p>

              <h2 className="pt-3 font-[var(--font-display)] text-[24px] font-bold text-[var(--color-brand-navy)]">
                Why Structured Prompts (CRAFT + Conversion Angles) Win
              </h2>
              <p>
                Every prompt pack in our{' '}
                <a
                  href="/resources/"
                  onClick={(e) => handleLink(e, '/resources/')}
                  className="font-semibold text-[var(--color-brand-cobalt)] underline underline-offset-2"
                >
                  5Digital Free Resource Vault
                </a>{' '}
                combines three proven disciplines:
              </p>
              <ul className="list-disc space-y-2.5 pl-5">
                <li>
                  <strong className="text-[var(--color-brand-navy)]">Copywriting &amp; Viral Hooks:</strong>{' '}
                  Outcome-driven hero headlines, abandoned cart flows, cold emails, and 3-second Reels hooks.
                </li>
                <li>
                  <strong className="text-[var(--color-brand-navy)]">CRAFT Prompt Engineering:</strong>{' '}
                  Explicit Context, Role, Action, Format, and Tone constraints for ChatGPT, Claude, Gemini, and n8n JSON nodes.
                </li>
                <li>
                  <strong className="text-[var(--color-brand-navy)]">Visual, SEO &amp; GEO Recipes:</strong>{' '}
                  Studio e-commerce photography prompts, JSON-LD schema audits, and AI answer-engine citation templates.
                </li>
              </ul>

              <div className="mt-8 rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-6">
                <p className="font-[var(--font-display)] text-[17px] font-bold text-[var(--color-brand-navy)]">
                  Explore 62+ Free Downloadable PDF Prompt Packs
                </p>
                <p className="mt-1.5 text-[14.5px]">
                  Filter by Copywriting, AI Prompts, Social Growth, E-Commerce, SEO, or Image Prompts—zero paywalls.
                </p>
                <div className="mt-4">
                  <a
                    href="/resources/"
                    onClick={(e) => handleLink(e, '/resources/')}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-brand-cobalt)] px-5 py-2 text-[14px] font-semibold text-white transition-colors hover:bg-[var(--color-brand-hover)]"
                  >
                    Open Free Resource Vault
                  </a>
                </div>
              </div>
            </>
          )}

          {matchedCaseStudy && (
            <>
              <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-[#05092b] shadow-md">
                <img
                  src={matchedCaseStudy.image}
                  alt={`${matchedCaseStudy.title} — 5Digital Case Study`}
                  className="w-full object-cover"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {matchedCaseStudy.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[var(--color-brand-subtle)] px-3 py-1 font-mono text-[12px] font-semibold text-[var(--color-brand-navy)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h2 className="pt-2 font-[var(--font-display)] text-[24px] font-bold text-[var(--color-brand-navy)]">
                The Challenge
              </h2>
              <p>{matchedCaseStudy.challenge}</p>

              <h2 className="pt-2 font-[var(--font-display)] text-[24px] font-bold text-[var(--color-brand-navy)]">
                The 5Digital Strategy
              </h2>
              <ul className="space-y-2.5">
                {matchedCaseStudy.strategy.map((step) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--color-brand-cobalt)]"
                      aria-hidden="true"
                    />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>

              <h2 className="pt-2 font-[var(--font-display)] text-[24px] font-bold text-[var(--color-brand-navy)]">
                Measurable Results
              </h2>
              <ul className="list-disc space-y-2 pl-5 font-medium text-[var(--color-brand-navy)]">
                {matchedCaseStudy.results.map((res) => (
                  <li key={res}>{res}</li>
                ))}
              </ul>

              <div className="mt-8 rounded-[var(--radius-lg)] border border-[var(--color-brand-cobalt)]/30 bg-[var(--color-brand-subtle)]/50 p-6">
                <p className="font-[var(--font-display)] text-[17px] font-bold text-[var(--color-brand-navy)]">
                  Want Similar Results in the Next 90 Days?
                </p>
                <p className="mt-1.5 text-[14.5px] text-[var(--color-ink-secondary)]">
                  Read our full{' '}
                  <a
                    href="/sales-letter/"
                    onClick={(e) => handleLink(e, '/sales-letter/')}
                    className="font-semibold text-[var(--color-brand-cobalt)] underline underline-offset-2"
                  >
                    90-Day Growth Sales Letter
                  </a>{' '}
                  or download the complete 33-page Sales Letter PDF with all 9 case studies.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={onScrollToAudit}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-brand-cobalt)] px-5 py-2 text-[14px] font-semibold text-white transition-colors hover:bg-[var(--color-brand-hover)] cursor-pointer"
                  >
                    Claim Free Strategy Session
                  </button>
                  <a
                    href="/downloads/5digital-sales-letter.pdf"
                    download="5Digital-Sales-Letter.pdf"
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-white px-4 py-2 text-[13.5px] font-semibold text-[var(--color-brand-navy)] hover:border-[var(--color-brand-cobalt)]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download Sales Letter PDF</span>
                  </a>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Further Reading */}
        <aside className="mt-14 border-t border-[var(--color-border-hairline)] pt-10">
          <h2 className="font-[var(--font-display)] text-[16px] font-semibold text-[var(--color-brand-navy)]">
            More Engineering &amp; Pricing Guides
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {otherArticles.map((item) => (
              <a
                key={item.slug}
                href={item.href}
                onClick={(e) => handleLink(e, item.href)}
                className="group rounded-[var(--radius-md)] border border-[var(--color-border-hairline)] bg-[var(--color-canvas)] p-5 transition-colors hover:border-[var(--color-brand-cobalt)] hover:bg-white"
              >
                <p className="text-[12px] text-[var(--color-ink-muted)]">
                  {item.category} · {item.readTime}
                </p>
                <p className="mt-2 font-[var(--font-display)] text-[15.5px] font-semibold text-[var(--color-brand-navy)] group-hover:text-[var(--color-brand-cobalt)]">
                  {item.h1}
                </p>
              </a>
            ))}
          </div>
        </aside>
      </div>
    </article>
  );
}
