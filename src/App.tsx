import { useEffect, useState } from 'react';
import { parseRoute, type AppRoute } from './lib/router';
import { AboutPage } from './pages/AboutPage';
import { AboutProofPage } from './pages/AboutProofPage';
import { BlogPage } from './pages/BlogPage';
import { CaseStudiesPage } from './pages/CaseStudiesPage';
import { CaseStudyDetailPage } from './pages/CaseStudyDetailPage';
import { HomePage } from './pages/HomePage';
import { SaasProjectsPage } from './pages/SaasProjectsPage';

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
    return <AboutPage />;
  }

  if (route.page === 'about-proof') {
    return <AboutProofPage initialCapability={route.capability} />;
  }

  if (route.page === 'blog') {
    return <BlogPage articleSlug={route.slug} />;
  }

  if (route.page === 'case-studies') {
    return route.slug ? (
      <CaseStudyDetailPage slug={route.slug} />
    ) : (
      <CaseStudiesPage />
    );
  }

  if (route.page === 'saas-projects') {
    return <SaasProjectsPage />;
  }

  return <HomePage targetSection={route.section} />;
}
