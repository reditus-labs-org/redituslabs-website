import type { CapabilitySlug } from '../types/content';

export type AppRoute =
  | { page: 'home'; section?: string }
  | { page: 'about' }
  | { page: 'about-proof'; capability?: CapabilitySlug }
  | { page: 'blog'; slug?: string }
  | { page: 'case-studies'; slug?: string }
  | { page: 'saas-projects' }
  | { page: 'privacy' }
  | { page: 'terms' }
  | { page: 'not-found' };

const VALID_CAPABILITIES = new Set<CapabilitySlug>([
  'intelligent-systems',
  'digital-products',
  'software-engineering',
  'interface-design',
]);

function parsePathSegments(pathname: string, hash: string): AppRoute {
  const cleanHash = hash.replace(/^#/, '');

  // Support legacy #/path links gracefully
  if (cleanHash.startsWith('/')) {
    return parsePathSegments(cleanHash, '');
  }

  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (normalized === '/') {
    const section = cleanHash && !cleanHash.startsWith('/') ? cleanHash : undefined;
    return { page: 'home', section };
  }

  const segments = normalized.split('/').filter(Boolean);
  const [root, second, third] = segments;

  if (root === 'about' && !third) {
    if (!second) return { page: 'about' };
    if (second === 'all') return { page: 'about-proof', capability: undefined };
    if (VALID_CAPABILITIES.has(second as CapabilitySlug)) {
      return { page: 'about-proof', capability: second as CapabilitySlug };
    }
    return { page: 'not-found' };
  }

  if (root === 'blog' && !third) {
    return { page: 'blog', slug: second || undefined };
  }

  if (root === 'case-studies' && !third) {
    return { page: 'case-studies', slug: second || undefined };
  }

  if (root === 'projects' && second === 'saas' && !third) {
    return { page: 'saas-projects' };
  }

  if (root === 'privacy' && !second) {
    return { page: 'privacy' };
  }

  if (root === 'terms' && !second) {
    return { page: 'terms' };
  }

  return { page: 'not-found' };
}

export function parseRoute(pathname: string, hash = ''): AppRoute {
  return parsePathSegments(pathname, hash);
}

export function navigateTo(to: string): void {
  if (typeof window === 'undefined') return;
  const url = new URL(to, window.location.origin);
  if (url.origin !== window.location.origin) {
    window.location.href = to;
    return;
  }
  const next = `${url.pathname}${url.search}${url.hash}`;
  if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== next) {
    window.history.pushState(null, '', next);
  }
  window.dispatchEvent(new PopStateEvent('popstate'));
}
