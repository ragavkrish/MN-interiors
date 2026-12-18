// Runs after `vite build` (see the "build" script in package.json).
// 1. Renders <App /> to HTML with the server bundle from dist-ssr/ and puts it
//    inside <div id="root"> in dist/index.html, so crawlers, link previews and
//    AI assistants get the page text without running JavaScript.
//    src/main.tsx then hydrates that HTML instead of building it again.
// 2. Writes the structured data from src/lib/schema.ts as JSON-LD in <head>.
// 3. Deletes dist-ssr/, which is only needed during the build.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const htmlPath = path.join(root, 'dist/index.html');
const ssrDir = path.join(root, 'dist-ssr');

const { render, buildStructuredData } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
);

let appHtml = render();

// React puts resource hints (<link rel="preload">) at the start of the output.
// Keep only the hero image hint and move it into <head>; the others would
// compete with the hero photo, the page's largest paint.
let heroPreload = '';
appHtml = appHtml.replace(/^(?:<link [^>]*?\/>)+/, (links) => {
  heroPreload = (links.match(/<link [^>]*?\/>/g) || []).find((l) => /fetchPriority="high"/.test(l)) || '';
  return '';
});

const jsonLd = buildStructuredData()
  .map((d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`)
  .join('\n    ');

let html = fs.readFileSync(htmlPath, 'utf8');
if (!html.includes('<div id="root"></div>')) throw new Error('prerender: empty <div id="root"></div> not found');
html = html
  .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
  .replace('</head>', `    ${heroPreload}\n    ${jsonLd}\n  </head>`);
fs.writeFileSync(htmlPath, html);
fs.rmSync(ssrDir, { recursive: true, force: true });

console.log(`prerender: wrote ${(appHtml.length / 1024).toFixed(0)} kB of HTML and ${buildStructuredData().length} JSON-LD blocks into dist/index.html`);
