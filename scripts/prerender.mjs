import fs from 'node:fs/promises';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const DIST_DIR = path.join(process.cwd(), 'dist');
const templateHtml = await fs.readFile(path.join(DIST_DIR, 'index.html'), 'utf8');

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildHtml(template, markup, seo, siteUrl) {
  const canonicalUrl = `${siteUrl}${seo.canonicalPath === '/404' ? '/' : seo.canonicalPath}`;
  let html = template;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(seo.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeHtml(seo.description)}" />`,
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:type" content="${seo.ogType}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeHtml(seo.title)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapeHtml(seo.description)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapeHtml(seo.title)}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${escapeHtml(seo.description)}" />`,
  );

  const extraHead = [];
  if (seo.noindex) {
    extraHead.push('<meta name="robots" content="noindex, nofollow" />');
  }
  for (const schema of seo.jsonLd) {
    extraHead.push(`<script type="application/ld+json">${JSON.stringify(schema)}</script>`);
  }
  if (extraHead.length > 0) {
    html = html.replace('</head>', `    ${extraHead.join('\n    ')}\n  </head>`);
  }

  return html.replace('<div id="app"></div>', `<div id="app">${markup}</div>`);
}

const vite = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: 'custom',
});

try {
  const { parseRoute } = await vite.ssrLoadModule('/src/lib/router.ts');
  const { getAllStaticRoutes, getRouteSeo, SITE_URL } = await vite.ssrLoadModule('/src/lib/seo.ts');
  const { HomePage } = await vite.ssrLoadModule('/src/pages/HomePage.tsx');
  const { AboutPage } = await vite.ssrLoadModule('/src/pages/AboutPage.tsx');
  const { AboutProofPage } = await vite.ssrLoadModule('/src/pages/AboutProofPage.tsx');
  const { BlogPage } = await vite.ssrLoadModule('/src/pages/BlogPage.tsx');
  const { CaseStudiesPage } = await vite.ssrLoadModule('/src/pages/CaseStudiesPage.tsx');
  const { CaseStudyDetailPage } = await vite.ssrLoadModule('/src/pages/CaseStudyDetailPage.tsx');
  const { SaasProjectsPage } = await vite.ssrLoadModule('/src/pages/SaasProjectsPage.tsx');
  const { PrivacyPage } = await vite.ssrLoadModule('/src/pages/PrivacyPage.tsx');
  const { TermsPage } = await vite.ssrLoadModule('/src/pages/TermsPage.tsx');
  const { NotFoundPage } = await vite.ssrLoadModule('/src/pages/NotFoundPage.tsx');

  function renderRouteElement(route) {
    switch (route.page) {
      case 'about':
        return React.createElement(AboutPage);
      case 'about-proof':
        return React.createElement(AboutProofPage, { initialCapability: route.capability });
      case 'blog':
        return React.createElement(BlogPage, { articleSlug: route.slug });
      case 'case-studies':
        return route.slug
          ? React.createElement(CaseStudyDetailPage, { slug: route.slug })
          : React.createElement(CaseStudiesPage);
      case 'saas-projects':
        return React.createElement(SaasProjectsPage);
      case 'privacy':
        return React.createElement(PrivacyPage);
      case 'terms':
        return React.createElement(TermsPage);
      case 'not-found':
        return React.createElement(NotFoundPage);
      default:
        return React.createElement(HomePage, { targetSection: route.section });
    }
  }

  const routes = getAllStaticRoutes();
  for (const routePath of routes) {
    const route = parseRoute(routePath, '');
    const seo = getRouteSeo(route);
    const markup = renderToStaticMarkup(renderRouteElement(route));
    const html = buildHtml(templateHtml, markup, seo, SITE_URL);

    const targetFile =
      routePath === '/'
        ? path.join(DIST_DIR, 'index.html')
        : path.join(DIST_DIR, routePath.slice(1), 'index.html');
    await fs.mkdir(path.dirname(targetFile), { recursive: true });
    await fs.writeFile(targetFile, html, 'utf8');
  }

  // Generate dist/404.html
  const notFoundRoute = { page: 'not-found' };
  const notFoundHtml = buildHtml(
    templateHtml,
    renderToStaticMarkup(renderRouteElement(notFoundRoute)),
    getRouteSeo(notFoundRoute),
    SITE_URL,
  );
  await fs.writeFile(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf8');

  // Generate dist/sitemap.xml with all static routes
  const today = new Date().toISOString().slice(0, 10);
  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...routes.map((r) => {
      const priority = r === '/' ? '1.0' : r.split('/').length <= 2 ? '0.8' : '0.6';
      return `  <url>\n    <loc>${SITE_URL}${r}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
    }),
    '</urlset>',
    '',
  ].join('\n');
  await fs.writeFile(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');

  console.log(`Prerendered ${routes.length} routes + 404.html and generated sitemap.xml.`);
} finally {
  await vite.close();
}
