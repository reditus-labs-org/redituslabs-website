import { lazy, Suspense, useEffect, useState } from 'react';
import { parseRoute, type AppRoute } from './lib/router';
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

function getCurrentRoute(): AppRoute {
  if (typeof window === 'undefined') return { page: 'home' };
  return parseRoute(window.location.hash);
}

export function App() {
  const [route, setRoute] = useState<AppRoute>(getCurrentRoute);

  useEffect(() => {
    const syncRoute = () => {
      const next = getCurrentRoute();
      setRoute(next);
      if (next.page !== 'home' || !next.section) {
        window.scrollTo(0, 0);
      }
    };
    window.addEventListener('hashchange', syncRoute);
    return () => window.removeEventListener('hashchange', syncRoute);
  }, []);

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

  return <HomePage targetSection={route.section} />;
}
