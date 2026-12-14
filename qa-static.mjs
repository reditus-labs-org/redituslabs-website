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
let aboutProofHtml = '';
let blogListHtml = '';
let blogDetailHtml = '';
let saasProjectsHtml = '';

try {
  const { App } = await vite.ssrLoadModule('/src/App.tsx');
  const { AboutProofPage } = await vite.ssrLoadModule('/src/pages/AboutProofPage.tsx');
  const { BlogPage } = await vite.ssrLoadModule('/src/pages/BlogPage.tsx');
  const { SaasProjectsPage } = await vite.ssrLoadModule('/src/pages/SaasProjectsPage.tsx');

  page = renderToStaticMarkup(React.createElement(App));
  aboutProofHtml = renderToStaticMarkup(
    React.createElement(AboutProofPage, { initialCapability: 'intelligent-systems' }),
  );
  blogListHtml = renderToStaticMarkup(React.createElement(BlogPage));
  blogDetailHtml = renderToStaticMarkup(
    React.createElement(BlogPage, { articleSlug: 'debugging-grounded-retrieval-pipelines' }),
  );
  saasProjectsHtml = renderToStaticMarkup(React.createElement(SaasProjectsPage));
} finally {
  await vite.close();
}

assert.equal((page.match(/<header\b/g) || []).length, 1, 'Exactly one header');
assert.equal((page.match(/<section\b/g) || []).length, 6, 'Six sections');
for (const id of ['home', 'about', 'mission', 'services', 'process', 'contact']) {
  assert(page.includes(`id="${id}"`), id);
}
const ids = new Set([...page.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
for (const m of page.matchAll(/href="#([^"]+)"/g)) {
  const target = m[1];
  if (target.startsWith('/')) {
    assert(
      target === '/blog' || target.startsWith('/about/') || target === '/projects/saas',
      'Known subpage route ' + target,
    );
  } else {
    assert(ids.has(target), 'Link target ' + target);
  }
}
assert.equal((page.match(/<footer\b/g) || []).length, 1);
for (const field of ['name', 'email', 'message']) {
  assert(page.includes(`name="${field}"`));
}
assert(page.includes('type="email"'));
assert(page.includes('role="status"'));

assert(aboutProofHtml.includes('Proof behind'), 'About proof renders');
assert(blogListHtml.includes('Notes from'), 'Blog list renders');
assert(blogDetailHtml.includes('Key Engineering Takeaways'), 'Blog article reader renders');
assert(saasProjectsHtml.includes('Meridian Ops'), 'SaaS projects page renders');

const allHtml = [page, aboutProofHtml, blogListHtml, blogDetailHtml, saasProjectsHtml].join('\n');
assert(!allHtml.includes('docs.google.com/spreadsheets'), 'No spreadsheet link in markup');
assert(!allHtml.includes('redtiduslabs'), 'No typo email in markup');

for (const m of allHtml.matchAll(/src="\.\/assets\/([^"]+)"/g)) {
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
for (const m of html.matchAll(/(?:src|href)="\.\/([^\"]+)"/g)) {
  assert(fs.existsSync(path.join('dist', m[1])), 'Build resource ' + m[1]);
}

console.log(
  'PASS: Home + AboutProof + Blog + SaasProjects TSX renders, separate per-section assets, modular CSS, structured dist/, and build resources.',
);
