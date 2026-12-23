// Runs after `vite build` (see the "build" script in package.json).
// For every page in src/routes.ts it:
// 1. renders the page with the server bundle from dist-ssr/ and puts the HTML
//    inside <div id="root">, so crawlers, link previews and AI assistants get
//    the page text without running JavaScript (src/main.tsx then hydrates it);
// 2. sets that page's <title>, description, canonical and Open Graph tags;
// 3. writes its structured data as JSON-LD in <head>;
// 4. saves it as dist/<file> (Cloudflare Pages serves contact.html at /contact).
// Then it writes dist/sitemap.xml from the same page list and deletes dist-ssr/.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const { render, getPages } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
if (!template.includes('<div id="root"></div>')) throw new Error('prerender: empty <div id="root"></div> not found');

const escAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const escText = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

/** Replaces the content="…" of one <meta> tag (matched by name or property), failing loudly if it's missing. */
function setMeta(html, attr, key, value) {
  const re = new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`prerender: <meta ${attr}="${key}"> not found in index.html`);
  return html.replace(re, `$1${escAttr(value)}$2`);
}

const pages = getPages();
for (const page of pages) {
  let appHtml = render(page.path);

  // React puts resource hints (<link rel="preload">) at the start of the output.
  // Keep only the high-priority one (the homepage hero photo) and move it into
  // <head>; the others would compete with the page's largest image.
  let preload = '';
  appHtml = appHtml.replace(/^(?:<link [^>]*?\/>)+/, (links) => {
    preload = (links.match(/<link [^>]*?\/>/g) || []).find((l) => /fetchPriority="high"/.test(l)) || '';
    return '';
  });

  const jsonLd = page.schema
    .map((d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`)
    .join('\n    ');

  let html = template.replace(/<title>[^<]*<\/title>/, `<title>${escText(page.title)}</title>`);
  html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${page.url}$2`);
  html = setMeta(html, 'name', 'description', page.description);
  html = setMeta(html, 'property', 'og:title', page.title);
  html = setMeta(html, 'property', 'og:description', page.description);
  html = setMeta(html, 'property', 'og:url', page.url);
  html = html
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
    .replace('</head>', `    ${preload ? `${preload}\n    ` : ''}${jsonLd}\n  </head>`);

  fs.mkdirSync(path.dirname(path.join(dist, page.file)), { recursive: true });
  fs.writeFileSync(path.join(dist, page.file), html);
  console.log(`prerender: ${page.path} → dist/${page.file} (${(appHtml.length / 1024).toFixed(0)} kB HTML, ${page.schema.length} JSON-LD)`);
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url>\n    <loc>${p.url}</loc>\n    <lastmod>${p.lastmod}</lastmod>\n  </url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
console.log(`prerender: sitemap.xml with ${pages.length} URLs`);

fs.rmSync(ssrDir, { recursive: true, force: true });
