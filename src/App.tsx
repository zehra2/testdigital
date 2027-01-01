import { useCallback, useEffect, useState } from 'react';
import { LayoutShell } from './components/LayoutShell';
import { ContactView, LegalView } from './components/PageViews';
import { HomePage } from './pages/HomePage';
import { AiAutomationPage } from './pages/AiAutomationPage';
import { WebDevelopmentPage } from './pages/WebDevelopmentPage';
import { SaasMvpPage } from './pages/SaasMvpPage';
import { SeoServicesPage } from './pages/SeoServicesPage';
import { DigitalMarketingPage } from './pages/DigitalMarketingPage';
import { UgcVideoAdsPage } from './pages/UgcVideoAdsPage';
import { IrelandMarketPage } from './pages/IrelandMarketPage';
import { NetherlandsMarketPage } from './pages/NetherlandsMarketPage';
import { EstoniaMarketPage } from './pages/EstoniaMarketPage';
import { PricingPage } from './pages/PricingPage';
import { ProcessPage } from './pages/ProcessPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { SalesLetterPage } from './pages/SalesLetterPage';
import { BlogArticlePage, BlogIndexPage } from './pages/BlogPages';
import { BLOG_ARTICLES } from './data/blogArticles';
import { normalizePath } from './config/navigation';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((href: string) => {
    const target = normalizePath(href);
    if (target !== normalizePath(window.location.pathname)) {
      window.history.pushState({}, '', target);
      setCurrentPath(target);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const scrollToAudit = useCallback(() => {
    const targetEl = document.getElementById('audit-form');
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(() => {
        const websiteInput = document.getElementById(
          'audit-website'
        ) as HTMLInputElement | null;
        websiteInput?.focus({ preventScroll: true });
      }, 380);
    }
  }, []);

  const renderRoute = () => {
    if (currentPath === '/web-development/') {
      return (
        <WebDevelopmentPage
          onNavigate={navigate}
          onScrollToAudit={scrollToAudit}
        />
      );
    }

    if (currentPath === '/ai-automation/') {
      return (
        <AiAutomationPage
          onNavigate={navigate}
          onScrollToAudit={scrollToAudit}
        />
      );
    }

    if (currentPath === '/saas-mvp-development/') {
      return (
        <SaasMvpPage
          onNavigate={navigate}
          onScrollToAudit={scrollToAudit}
        />
      );
    }

    if (currentPath === '/seo-services/') {
      return (
        <SeoServicesPage
          onNavigate={navigate}
          onScrollToAudit={scrollToAudit}
        />
      );
    }

    if (currentPath === '/digital-marketing/') {
      return (
        <DigitalMarketingPage
          onNavigate={navigate}
          onScrollToAudit={scrollToAudit}
        />
      );
    }

    if (currentPath === '/ugc-video-ads/') {
      return (
        <UgcVideoAdsPage
          onNavigate={navigate}
          onScrollToAudit={scrollToAudit}
        />
      );
    }

    if (currentPath === '/ireland/') {
      return (
        <IrelandMarketPage
          onNavigate={navigate}
          onScrollToAudit={scrollToAudit}
        />
      );
    }

    if (currentPath === '/netherlands/') {
      return (
        <NetherlandsMarketPage
          onNavigate={navigate}
          onScrollToAudit={scrollToAudit}
        />
      );
    }

    if (currentPath === '/estonia/') {
      return (
        <EstoniaMarketPage
          onNavigate={navigate}
          onScrollToAudit={scrollToAudit}
        />
      );
    }

    if (currentPath === '/pricing/') {
      return (
        <PricingPage
          onNavigate={navigate}
          onScrollToAudit={scrollToAudit}
        />
      );
    }

    if (currentPath === '/process/') {
      return (
        <ProcessPage
          onNavigate={navigate}
          onScrollToAudit={scrollToAudit}
        />
      );
    }

    if (currentPath === '/resources/') {
      return (
        <ResourcesPage
          onNavigate={navigate}
          onScrollToAudit={scrollToAudit}
        />
      );
    }

    if (currentPath === '/sales-letter/') {
      return (
        <SalesLetterPage
          onNavigate={navigate}
          onScrollToAudit={scrollToAudit}
        />
      );
    }

    if (currentPath === '/blog/') {
      return (
        <BlogIndexPage
          onNavigate={navigate}
          onScrollToAudit={scrollToAudit}
        />
      );
    }

    const matchedArticle = BLOG_ARTICLES.find(
      (article) => normalizePath(article.href) === currentPath
    );
    if (matchedArticle) {
      return (
        <BlogArticlePage
          article={matchedArticle}
          onNavigate={navigate}
          onScrollToAudit={scrollToAudit}
        />
      );
    }

    if (currentPath === '/contact/') {
      return <ContactView onNavigate={navigate} onScrollToAudit={scrollToAudit} />;
    }

    if (currentPath === '/privacy-policy/') {
      return <LegalView type="privacy" />;
    }

    if (currentPath === '/terms-of-service/') {
      return <LegalView type="terms" />;
    }

    return <HomePage onNavigate={navigate} onScrollToAudit={scrollToAudit} />;
  };

  return (
    <LayoutShell
      currentPath={currentPath}
      onNavigate={navigate}
      onScrollToAudit={scrollToAudit}
    >
      {renderRoute()}
    </LayoutShell>
  );
}
