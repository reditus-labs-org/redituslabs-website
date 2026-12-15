import type { CapabilitySlug } from '../types/content';

export type AppRoute =
  | { page: 'home'; section?: string }
  | { page: 'about' }
  | { page: 'about-proof'; capability?: CapabilitySlug }
  | { page: 'blog'; slug?: string }
  | { page: 'case-studies'; slug?: string }
  | { page: 'saas-projects' };

const VALID_CAPABILITIES = new Set<CapabilitySlug>([
  'intelligent-systems',
  'digital-products',
  'software-engineering',
  'interface-design',
]);

export function parseRoute(hash: string): AppRoute {
  const clean = hash.replace(/^#/, '');
  if (!clean.startsWith('/')) {
    return { page: 'home', section: clean || undefined };
  }

  const segments = clean.split('/').filter(Boolean);
  const [root, second] = segments;

  if (root === 'about') {
    if (!second) {
      return { page: 'about' };
    }
    const capability =
      second && VALID_CAPABILITIES.has(second as CapabilitySlug)
        ? (second as CapabilitySlug)
        : undefined;
    return { page: 'about-proof', capability };
  }

  if (root === 'blog') {
    return { page: 'blog', slug: second || undefined };
  }

  if (root === 'case-studies') {
    return { page: 'case-studies', slug: second || undefined };
  }

  if (root === 'projects' && second === 'saas') {
    return { page: 'saas-projects' };
  }

  return { page: 'home' };
}
