import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

function walkFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walkFiles(full));
    else results.push(full);
  }
  return results;
}

const vite = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: 'custom',
});

let page = '';
let aboutPageHtml = '';
let aboutProofHtml = '';
let blogListHtml = '';
let blogDetailHtml = '';
let caseStudiesHtml = '';
let caseStudyDetailHtml = '';
let saasProjectsHtml = '';
let privacyHtml = '';
let termsHtml = '';
let notFoundHtml = '';

try {
  const { App } = await vite.ssrLoadModule('/src/App.tsx');
  const { AboutPage } = await vite.ssrLoadModule('/src/pages/AboutPage.tsx');
  const { AboutProofPage } = await vite.ssrLoadModule('/src/pages/AboutProofPage.tsx');
  const { BlogPage } = await vite.ssrLoadModule('/src/pages/BlogPage.tsx');
  const { CaseStudiesPage } = await vite.ssrLoadModule('/src/pages/CaseStudiesPage.tsx');
  const { CaseStudyDetailPage } = await vite.ssrLoadModule('/src/pages/CaseStudyDetailPage.tsx');
  const { SaasProjectsPage } = await vite.ssrLoadModule('/src/pages/SaasProjectsPage.tsx');
  const { PrivacyPage } = await vite.ssrLoadModule('/src/pages/PrivacyPage.tsx');
  const { TermsPage } = await vite.ssrLoadModule('/src/pages/TermsPage.tsx');
  const { NotFoundPage } = await vite.ssrLoadModule('/src/pages/NotFoundPage.tsx');

  page = renderToStaticMarkup(React.createElement(App));
  aboutPageHtml = renderToStaticMarkup(React.createElement(AboutPage));
  aboutProofHtml = renderToStaticMarkup(
    React.createElement(AboutProofPage, { initialCapability: 'intelligent-systems' }),
  );
  blogListHtml = renderToStaticMarkup(React.createElement(BlogPage));
  blogDetailHtml = renderToStaticMarkup(
    React.createElement(BlogPage, { articleSlug: 'debugging-grounded-retrieval-pipelines' }),
  );
  caseStudiesHtml = renderToStaticMarkup(React.createElement(CaseStudiesPage));
  caseStudyDetailHtml = renderToStaticMarkup(
    React.createElement(CaseStudyDetailPage, { slug: 'vanguard-field-companion' }),
  );
  saasProjectsHtml = renderToStaticMarkup(React.createElement(SaasProjectsPage));
  privacyHtml = renderToStaticMarkup(React.createElement(PrivacyPage));
  termsHtml = renderToStaticMarkup(React.createElement(TermsPage));
  notFoundHtml = renderToStaticMarkup(React.createElement(NotFoundPage));
} finally {
  await vite.close();
}

assert.equal((page.match(/<header\b/g) || []).length, 1, 'Exactly one header');
assert.equal((page.match(/<section\b/g) || []).length, 4, 'Four main landing sections (About/Mission moved to dedicated page)');
for (const id of ['home', 'services', 'process', 'contact']) {
  assert(page.includes(`id="${id}"`), id);
}
assert(!page.includes('id="about-heading"'), 'About section removed from main landing page');
assert(!page.includes('id="mission-heading"'), 'Mission section removed from main landing page');
assert(page.includes('class="services-heading"') && page.includes('id="services-heading">Capabilities</h2>'), 'Capabilities heading renders as a standalone heading');
assert(page.includes('class="services-count" aria-label="7 areas of expertise"'), 'Capabilities count is a sibling badge');
assert(page.includes('class="services-grid"'), 'Capabilities render in a responsive grid');
const ids = new Set([...page.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
for (const m of page.matchAll(/href="#([^"]+)"/g)) {
  const target = m[1];
  if (target.startsWith('/')) {
    assert(
      target === '/about' ||
        target === '/blog' ||
        target === '/case-studies' ||
        target.startsWith('/about/') ||
        target.startsWith('/case-studies/') ||
        target === '/projects/saas',
      'Known subpage route ' + target,
    );
  } else {
    assert(ids.has(target), 'Link target ' + target);
  }
}
assert.equal((page.match(/<footer\b/g) || []).length, 1);
assert(page.includes('class="footer-wordmark" aria-hidden="true">ReditusLabs</p>'), 'Footer wordmark uses ReditusLabs capitalization');
assert(page.includes('aria-label="ReditusLabs home"'), 'Footer home label uses ReditusLabs capitalization');
assert(!page.includes('>Redituslabs</p>'), 'Footer copyright and wordmark use a capital L');
assert(page.includes('https://www.linkedin.com/company/reditus-labs/'), 'LinkedIn links to the company page');
assert(!page.includes('https://www.linkedin.com/company/redituslabs/'), 'Broken LinkedIn URL is absent');
for (const field of ['name', 'email', 'message']) {
  assert(page.includes(`name="${field}"`));
}
assert(page.includes('type="email"'));
assert(page.includes('role="status"'));

assert(aboutPageHtml.includes('about-hero-visual'), 'About Us hero image section renders');
assert(aboutPageHtml.includes('about-editorial'), 'About Us dark editorial section renders');
assert(aboutPageHtml.includes('Purpose drives'), 'Purpose drives progress section renders on About Us page');
assert(aboutPageHtml.includes('about-team-grid'), 'About Us team grid section renders');
assert(aboutProofHtml.includes('Proof behind'), 'About proof renders');
assert(blogListHtml.includes('Latest thinking') && blogListHtml.includes('journal-filters'), 'Editorial blog listing and filters render');
assert(blogDetailHtml.includes('Key takeaways') && blogDetailHtml.includes('journal-prose'), 'Editorial blog article renders');
assert(caseStudiesHtml.includes('Case Studies') && caseStudiesHtml.includes('data-case-number="10"'), 'Case Studies renders 1..10 horizontal showcase');
assert(caseStudiesHtml.includes('/assets/case-studies/cs-mountain-summit.webp') && !caseStudiesHtml.includes('/assets/hero/'), 'Case Studies uses separate man-free mountain assets');
assert(caseStudyDetailHtml.includes('Unified Editorial Design System') || caseStudyDetailHtml.includes('Offline-First Inspection Companion'), 'Case Study detail page renders full article');
assert(!caseStudyDetailHtml.includes('/assets/contact/'), 'Case Study detail uses separate asset directory');
assert(saasProjectsHtml.includes('Meridian Ops'), 'SaaS projects page renders');
assert(privacyHtml.includes('Privacy') && privacyHtml.includes('1. Who we are'), 'Privacy page renders');
assert(termsHtml.includes('Terms') && termsHtml.includes('2. Using the site means accepting these terms'), 'Terms page renders');
assert(notFoundHtml.includes('Page not') && notFoundHtml.includes('Return Home'), '404 page renders');

const allHtml = [page, aboutPageHtml, aboutProofHtml, blogListHtml, blogDetailHtml, caseStudiesHtml, caseStudyDetailHtml, saasProjectsHtml, privacyHtml, termsHtml, notFoundHtml].join('\n');
assert(!allHtml.includes('docs.google.com/spreadsheets'), 'No spreadsheet link in markup');
assert(!allHtml.includes('redtiduslabs'), 'No typo email in markup');

for (const m of allHtml.matchAll(/src="\/assets\/([^"]+)"/g)) {
  assert(fs.existsSync(path.join('public/assets', m[1])), 'Public asset ' + m[1]);
  assert(fs.existsSync(path.join('dist/assets', m[1])), 'Built asset ' + m[1]);
}

const cssFiles = [
  'src/style.css',
  ...fs.readdirSync('src/styles').map((file) => path.join('src/styles', file)),
];
const css = cssFiles.map((file) => fs.readFileSync(file, 'utf8')).join('\n');
for (const m of css.matchAll(/url\(['"]?\/assets\/([^'"\)]+)['"]?\)/g)) {
  assert(fs.existsSync(path.join('public/assets', m[1])), 'CSS asset ' + m[1]);
}
assert(css.includes('prefers-reduced-motion'));

assert(fs.existsSync('dist/index.html'));
assert(fs.existsSync('dist/js'), 'dist/js directory exists');
assert(fs.existsSync('dist/css'), 'dist/css directory exists');
assert(fs.existsSync('dist/assets'), 'dist/assets directory exists');

const jsEntries = walkFiles('dist/js');
const cssEntries = walkFiles('dist/css');
const assetEntries = walkFiles('dist/assets');
assert(jsEntries.some((f) => f.endsWith('.js')) && jsEntries.every((f) => f.endsWith('.js')), 'dist/js contains only JS');
assert(cssEntries.some((f) => f.endsWith('.css')) && cssEntries.every((f) => f.endsWith('.css')), 'dist/css contains only CSS');
assert(
  assetEntries.length > 0 && assetEntries.every((f) => !f.endsWith('.js') && !f.endsWith('.css')),
  'dist/assets contains only static assets',
);

const html = fs.readFileSync('dist/index.html', 'utf8');
for (const m of html.matchAll(/(?:src|href)="\/(js|css|assets)\/([^\"]+)"/g)) {
  assert(fs.existsSync(path.join('dist', m[1], m[2])), 'Build resource ' + m[1] + '/' + m[2]);
}
assert(fs.existsSync('dist/about/index.html'), 'Prerendered /about exists');
assert(fs.existsSync('dist/privacy/index.html'), 'Prerendered /privacy exists');
assert(fs.existsSync('dist/terms/index.html'), 'Prerendered /terms exists');
assert(fs.existsSync('dist/404.html'), 'Prerendered 404.html exists');
assert(fs.existsSync('dist/sitemap.xml'), 'Generated dist/sitemap.xml exists');
assert(fs.existsSync('dist/robots.txt'), 'dist/robots.txt exists');

console.log(
  'PASS: Home + About + Blog + CaseStudies + SaasProjects + Privacy + Terms + 404 TSX renders, prerendered HTML, sitemap, and build resources.',
);
