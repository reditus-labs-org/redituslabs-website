import { CAPABILITY_PROOFS } from '../data/aboutProofData';
import { BLOG_ARTICLES } from '../data/blogData';
import { CASE_STUDIES } from '../data/caseStudiesData';
import { CONTACT_EMAIL, SOCIAL_LINKS } from '../data/landingData';
import type { AppRoute } from './router';

export const SITE_URL = 'https://reditus-labs.netlify.app';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/about/about-hero-studio.webp`;

export interface RouteSeo {
  title: string;
  description: string;
  canonicalPath: string;
  ogType: 'website' | 'article';
  noindex?: boolean;
  jsonLd: Array<Record<string, unknown>>;
}

function makeBreadcrumbs(items: Array<{ name: string; path: string }>): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function getRouteSeo(route: AppRoute): RouteSeo {
  if (route.page === 'about') {
    return {
      title: 'About Us — Reditus Labs',
      description:
        'Meet Reditus Labs: a creative engineering lab combining product design, software engineering, and intelligent systems.',
      canonicalPath: '/about',
      ogType: 'website',
      jsonLd: [
        makeBreadcrumbs([
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ]),
      ],
    };
  }

  if (route.page === 'about-proof') {
    const cap = route.capability
      ? CAPABILITY_PROOFS.find((c) => c.slug === route.capability)
      : undefined;
    const path = cap ? `/about/${cap.slug}` : '/about/all';
    return {
      title: cap ? `${cap.title} Proof — Reditus Labs` : 'Capabilities in Practice — Reditus Labs',
      description:
        cap?.thesis ??
        'Verifiable engineering metrics, shipped systems, and capability proofs across AI, SaaS, software engineering, and interface design.',
      canonicalPath: path,
      ogType: 'website',
      jsonLd: [
        makeBreadcrumbs([
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
          { name: cap ? cap.title : 'Capabilities Proof', path },
        ]),
      ],
    };
  }

  if (route.page === 'blog') {
    const article = route.slug ? BLOG_ARTICLES.find((a) => a.slug === route.slug) : undefined;
    if (article) {
      const path = `/blog/${article.slug}`;
      return {
        title: `${article.title} — Reditus Labs Journal`,
        description: article.excerpt,
        canonicalPath: path,
        ogType: 'article',
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: article.title,
            description: article.excerpt,
            datePublished: article.date,
            author: {
              '@type': 'Person',
              name: article.author,
              jobTitle: article.role,
            },
            publisher: {
              '@type': 'Organization',
              name: 'Reditus Labs',
              url: SITE_URL,
            },
            mainEntityOfPage: `${SITE_URL}${path}`,
          },
          makeBreadcrumbs([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: article.title, path },
          ]),
        ],
      };
    }

    return {
      title: 'Engineering Journal & Blog — Reditus Labs',
      description:
        'Technical essays and engineering notes on grounded retrieval, SaaS architecture, design systems, and software craft.',
      canonicalPath: '/blog',
      ogType: 'website',
      jsonLd: [
        makeBreadcrumbs([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
        ]),
      ],
    };
  }

  if (route.page === 'case-studies') {
    const study = route.slug ? CASE_STUDIES.find((s) => s.slug === route.slug) : undefined;
    if (study) {
      const path = `/case-studies/${study.slug}`;
      return {
        title: `${study.title} — Case Study #${String(study.number).padStart(2, '0')} | Reditus Labs`,
        description: study.summary,
        canonicalPath: path,
        ogType: 'article',
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: study.title,
            description: study.summary,
            author: {
              '@type': 'Organization',
              name: 'Reditus Labs',
            },
            publisher: {
              '@type': 'Organization',
              name: 'Reditus Labs',
              url: SITE_URL,
            },
            mainEntityOfPage: `${SITE_URL}${path}`,
          },
          makeBreadcrumbs([
            { name: 'Home', path: '/' },
            { name: 'Case Studies', path: '/case-studies' },
            { name: study.title, path },
          ]),
        ],
      };
    }

    return {
      title: 'Case Studies — Reditus Labs',
      description:
        'Selected product engineering, AI systems, and interface design case studies shipped by Reditus Labs.',
      canonicalPath: '/case-studies',
      ogType: 'website',
      jsonLd: [
        makeBreadcrumbs([
          { name: 'Home', path: '/' },
          { name: 'Case Studies', path: '/case-studies' },
        ]),
      ],
    };
  }

  if (route.page === 'saas-projects') {
    return {
      title: 'SaaS & Product Engineering — Reditus Labs',
      description:
        'Multi-tenant SaaS platforms, AI workflow products, and resilient web applications engineered by Reditus Labs.',
      canonicalPath: '/projects/saas',
      ogType: 'website',
      jsonLd: [
        makeBreadcrumbs([
          { name: 'Home', path: '/' },
          { name: 'SaaS Projects', path: '/projects/saas' },
        ]),
      ],
    };
  }

  if (route.page === 'privacy') {
    return {
      title: 'Privacy Policy — Reditus Labs',
      description: 'How Reditus Labs collects, uses, stores, and protects inquiry and booking contact details.',
      canonicalPath: '/privacy',
      ogType: 'website',
      jsonLd: [
        makeBreadcrumbs([
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy' },
        ]),
      ],
    };
  }

  if (route.page === 'terms') {
    return {
      title: 'Terms & Conditions — Reditus Labs',
      description: 'Terms and conditions governing the use of the Reditus Labs website and consultation requests.',
      canonicalPath: '/terms',
      ogType: 'website',
      jsonLd: [
        makeBreadcrumbs([
          { name: 'Home', path: '/' },
          { name: 'Terms & Conditions', path: '/terms' },
        ]),
      ],
    };
  }

  if (route.page === 'not-found') {
    return {
      title: 'Page Not Found — Reditus Labs',
      description: 'The requested page could not be found on Reditus Labs.',
      canonicalPath: '/404',
      ogType: 'website',
      noindex: true,
      jsonLd: [],
    };
  }

  return {
    title: 'Reditus — Creative Engineering Lab',
    description:
      'Reditus Labs is a creative engineering lab. We design, engineer, and evolve digital products, intelligent systems, and technology experiences.',
    canonicalPath: '/',
    ogType: 'website',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Reditus Labs',
        url: SITE_URL,
        logo: `${SITE_URL}/assets/brand/logo-black.svg`,
        email: CONTACT_EMAIL,
        sameAs: SOCIAL_LINKS.map((s) => s.href),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
        name: 'Reditus Labs',
        url: SITE_URL,
        image: DEFAULT_OG_IMAGE,
        email: CONTACT_EMAIL,
        description:
          'Creative engineering lab designing and engineering digital products, intelligent systems, SaaS platforms, and interfaces.',
        areaServed: 'Worldwide',
        serviceType: [
          'AI & Intelligent Systems',
          'SaaS & Product Engineering',
          'Web & Applications',
          'Automation & Integrations',
          'Software Engineering',
          'UI/UX & Digital Experiences',
        ],
      },
    ],
  };
}

export function getAllStaticRoutes(): string[] {
  return [
    '/',
    '/about',
    ...CAPABILITY_PROOFS.map((c) => `/about/${c.slug}`),
    '/case-studies',
    ...CASE_STUDIES.map((s) => `/case-studies/${s.slug}`),
    '/blog',
    ...BLOG_ARTICLES.map((a) => `/blog/${a.slug}`),
    '/projects/saas',
    '/privacy',
    '/terms',
  ];
}
