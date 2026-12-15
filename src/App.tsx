import { lazy, Suspense, useEffect, useState } from 'react';
import { navigateTo, parseRoute, type AppRoute } from './lib/router';
import { getRouteSeo, SITE_URL } from './lib/seo';
import { HomePage } from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const AboutProofPage = lazy(() =>
  import('./pages/AboutProofPage').then((m) => ({ default: m.AboutProofPage })),
);
const BlogPage = lazy(() => import('./pages/BlogPage').then((m) => ({ default: m.BlogPage })));
const CaseStudiesPage = lazy(() =>
  import('./pages/CaseStudiesPage').then((m) => ({ default: m.CaseStudiesPage })),
);
const CaseStudyDetailPage = lazy(() =>
  import('./pages/CaseStudyDetailPage').then((m) => ({ default: m.CaseStudyDetailPage })),
);
const SaasProjectsPage = lazy(() =>
  import('./pages/SaasProjectsPage').then((m) => ({ default: m.SaasProjectsPage })),
);
const PrivacyPage = lazy(() => import('./pages/PrivacyPage').then((m) => ({ default: m.PrivacyPage })));
const TermsPage = lazy(() => import('./pages/TermsPage').then((m) => ({ default: m.TermsPage })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));

interface AppProps {
  initialPath?: string;
}

function getCurrentRoute(initialPath?: string): AppRoute {
  if (initialPath !== undefined) {
    return parseRoute(initialPath, '');
  }
  if (typeof window === 'undefined') return { page: 'home' };
  return parseRoute(window.location.pathname, window.location.hash);
}

export function App({ initialPath }: AppProps) {
  const [route, setRoute] = useState<AppRoute>(() => getCurrentRoute(initialPath));

  useEffect(() => {
    // Normalize legacy #/path URLs on initial load
    if (window.location.hash.startsWith('#/')) {
      const cleanPath = window.location.hash.slice(1);
      window.history.replaceState(null, '', cleanPath);
    }

    const syncRoute = () => {
      const next = getCurrentRoute();
      setRoute(next);
      if (next.page !== 'home' || !next.section) {
        window.scrollTo(0, 0);
      }
    };

    const onDocumentClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      if (!(event.target instanceof Element)) return;
      const anchor = event.target.closest<HTMLAnchorElement>('a[href]');
      if (!anchor) return;
      if (anchor.target && anchor.target !== '_self') return;
      if (anchor.hasAttribute('download')) return;

      const rawHref = anchor.getAttribute('href') ?? '';
      if (!rawHref || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) return;
      if (rawHref.startsWith('#') && !rawHref.startsWith('#/')) return;

      const url = new URL(anchor.href, window.location.origin);
      if (url.origin !== window.location.origin) return;

      // Same-page hash scroll on "/" is handled by motion.ts
      if (url.pathname === '/' && url.hash && window.location.pathname === '/') return;

      event.preventDefault();
      navigateTo(rawHref.startsWith('#/') ? rawHref.slice(1) : `${url.pathname}${url.search}${url.hash}`);
    };

    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    document.addEventListener('click', onDocumentClick);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
      document.removeEventListener('click', onDocumentClick);
    };
  }, []);

  useEffect(() => {
    const seo = getRouteSeo(route);
    document.title = seo.title;
    const desc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (desc) desc.content = seo.description;
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = `${SITE_URL}${seo.canonicalPath}`;
  }, [route]);

  if (route.page === 'about') {
    return (
      <Suspense fallback={null}>
        <AboutPage />
      </Suspense>
    );
  }

  if (route.page === 'about-proof') {
    return (
      <Suspense fallback={null}>
        <AboutProofPage initialCapability={route.capability} />
      </Suspense>
    );
  }

  if (route.page === 'blog') {
    return (
      <Suspense fallback={null}>
        <BlogPage articleSlug={route.slug} />
      </Suspense>
    );
  }

  if (route.page === 'case-studies') {
    return (
      <Suspense fallback={null}>
        {route.slug ? <CaseStudyDetailPage slug={route.slug} /> : <CaseStudiesPage />}
      </Suspense>
    );
  }

  if (route.page === 'saas-projects') {
    return (
      <Suspense fallback={null}>
        <SaasProjectsPage />
      </Suspense>
    );
  }

  if (route.page === 'privacy') {
    return (
      <Suspense fallback={null}>
        <PrivacyPage />
      </Suspense>
    );
  }

  if (route.page === 'terms') {
    return (
      <Suspense fallback={null}>
        <TermsPage />
      </Suspense>
    );
  }

  if (route.page === 'not-found') {
    return (
      <Suspense fallback={null}>
        <NotFoundPage />
      </Suspense>
    );
  }

  return <HomePage targetSection={route.section} />;
}
