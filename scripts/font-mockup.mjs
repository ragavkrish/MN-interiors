#!/usr/bin/env node
/**
 * Builds a design mockup for one font version of the site, from a git commit.
 *
 *   node scripts/font-mockup.mjs <commit> <slug> "<title>" ["<live preview url>"]
 *   e.g. node scripts/font-mockup.mjs b43a4c6 02-instrument-serif-inter "Font test 02" https://b3295bfc.mn-interiors.pages.dev
 *
 * What it does:
 *  1. checks the commit out into a temporary worktree, installs and builds it;
 *  2. serves the built site and screenshots the homepage and /contact on a laptop and a phone
 *     (scrolling through first, so every scroll-reveal section is visible);
 *  3. composes a presentation sheet (laptop and phone in perspective, plus a type specimen
 *     set in the version's real fonts) and writes everything to design/font-tests/<slug>/.
 *
 * Needs Playwright with Chromium (preinstalled in the cloud environment), ImageMagick and bun.
 */
import { execSync } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { extname, join, resolve } from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const [commit, slug, title, previewUrl = ''] = process.argv.slice(2);
if (!commit || !slug || !title) {
  console.error('usage: node scripts/font-mockup.mjs <commit> <slug> "<title>" ["<preview url>"]');
  process.exit(1);
}

const ROOT = resolve(new URL('..', import.meta.url).pathname);
const OUT = join(ROOT, 'design', 'font-tests', slug);
const WORK = join(tmpdir(), `mn-mockup-${slug}`);
const sh = (cmd, cwd = ROOT) => execSync(cmd, { cwd, stdio: ['ignore', 'pipe', 'inherit'] }).toString().trim();

const sha = sh(`git rev-parse --short ${commit}`);
const subject = sh(`git log -1 --format=%s ${commit}`);
const date = sh(`git log -1 --format=%cs ${commit}`);

// 1. Build the commit in a throwaway worktree
if (existsSync(WORK)) sh(`git worktree remove --force ${WORK}`);
sh(`git worktree add --detach ${WORK} ${commit}`);
try {
  console.log(`building ${sha} …`);
  sh('bun install --frozen-lockfile', WORK);
  sh('npm run build', WORK);

  // 2. Serve dist/ (clean URLs like Cloudflare Pages: /contact → contact.html)
  const DIST = join(WORK, 'dist');
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.json': 'application/json' };
  const server = createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]);
    if (p === '/') p = '/index.html';
    let file = join(DIST, p);
    if (!existsSync(file) && existsSync(file + '.html')) file += '.html';
    if (!existsSync(file) || statSync(file).isDirectory()) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream' });
    res.end(readFileSync(file));
  }).listen(0);
  const BASE = `http://localhost:${server.address().port}`;

  mkdirSync(OUT, { recursive: true });
  const shotsDir = join(DIST, '__shots');
  mkdirSync(shotsDir, { recursive: true });

  const browser = await chromium.launch();
  const capture = async ({ path, width, height, scale, name, mobile }) => {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale, isMobile: mobile, hasTouch: mobile });
    // Map embeds are not part of the design and are blocked offline; drop them
    await page.route(/google\.com\/maps/, (r) => r.abort());
    await page.goto(BASE + path, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(4500); // homepage logo intro
    await page.screenshot({ path: join(shotsDir, `${name}-fold.png`) });
    // Walk down the page so scroll-triggered sections reveal, then back to the top
    await page.evaluate(async () => {
      const step = innerHeight * 0.6;
      for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
        scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 260));
      }
      scrollTo(0, 0);
    });
    // Lazy photos only load near the viewport: load every image now and wait for all of them
    await page.evaluate(async () => {
      document.querySelectorAll('img').forEach((img) => { img.loading = 'eager'; img.decoding = 'sync'; });
      await Promise.all([...document.images].map((img) => (img.complete && img.naturalWidth ? null : new Promise((r) => { img.onload = img.onerror = r; setTimeout(r, 8000); }))));
      await Promise.all([...document.images].map((img) => img.decode().catch(() => {})));
    });
    await page.waitForTimeout(1500);
    await page.screenshot({ path: join(shotsDir, `${name}-full.png`), fullPage: true });
    await page.close();
  };

  console.log('screenshots …');
  await capture({ path: '/', width: 1440, height: 900, scale: 2, name: 'home-desktop' });
  await capture({ path: '/contact', width: 1440, height: 900, scale: 2, name: 'contact-desktop' });
  await capture({ path: '/', width: 390, height: 844, scale: 2, name: 'home-phone', mobile: true });
  await capture({ path: '/contact', width: 390, height: 844, scale: 2, name: 'contact-phone', mobile: true });

  // 3. Compose the sheet on the site's own origin so its @font-face rules (the real fonts) apply
  console.log('composing mockup …');
  const page = await browser.newPage({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 2 });
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  const fonts = await page.evaluate(() => {
    const first = (el) => getComputedStyle(el).fontFamily.split(',')[0].replace(/["']/g, '').replace(/ Variable$/, '').trim();
    return { heading: first(document.querySelector('h1')), body: first(document.body), headingStack: getComputedStyle(document.querySelector('h1')).fontFamily, bodyStack: getComputedStyle(document.body).fontFamily };
  });
  await page.evaluate(({ fonts, title, sha, date, previewUrl }) => {
    document.querySelectorAll('body > *, script').forEach((n) => n.remove());
    document.documentElement.style.background = '#16181D';
    const style = document.createElement('style');
    style.textContent = `
      html, body { margin: 0; width: 1600px; height: 1000px; overflow: hidden; }
      body { background: radial-gradient(1200px 700px at 78% 40%, #F6E7DF 0%, #EAD3C6 55%, #D9B7A5 100%); font-family: ${fonts.bodyStack}; color: #16181D; }
      .sheet { position: relative; width: 1600px; height: 1000px; }
      .spec { position: absolute; left: 72px; top: 64px; width: 470px; z-index: 3; }
      .eyebrow { font-size: 12px; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; color: #934126; margin: 0; }
      .title { font-family: ${fonts.headingStack}; font-weight: 500; font-size: 58px; line-height: 1; margin: 14px 0 6px; letter-spacing: -0.01em; }
      .meta { font-size: 13px; color: #5F6268; margin: 0 0 34px; }
      .aa { font-family: ${fonts.headingStack}; font-size: 176px; line-height: .86; letter-spacing: -0.02em; margin: 0; color: #B5532F; }
      .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 0; margin: 26px 0 26px; border-top: 1.5px solid #16181D; }
      .pair div { padding: 14px 16px 0 0; }
      .pair small { display: block; font-size: 11px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: #5F6268; margin-bottom: 6px; }
      .pair b { font-size: 24px; font-weight: 600; display: block; line-height: 1.1; }
      .pair .h b { font-family: ${fonts.headingStack}; font-size: 30px; font-weight: 500; }
      .sample-h { font-family: ${fonts.headingStack}; font-size: 40px; line-height: 1.05; margin: 0 0 12px; font-weight: 500; }
      .sample-b { font-size: 16px; line-height: 1.65; color: #3B3E45; margin: 0 0 18px; }
      .glyphs { font-size: 15px; color: #3B3E45; letter-spacing: .02em; margin: 0; }
      .glyphs span { font-family: ${fonts.headingStack}; font-size: 22px; color: #16181D; }
      .link { position: absolute; left: 72px; bottom: 56px; font-size: 13px; color: #3B3E45; z-index: 3; }
      .link b { color: #16181D; }
      .scene { position: absolute; inset: 0; perspective: 2400px; perspective-origin: 70% 40%; }
      .laptop { position: absolute; left: 610px; top: 118px; width: 900px; transform: rotateY(-16deg) rotateX(5deg) rotateZ(0.6deg); transform-style: preserve-3d; filter: drop-shadow(0 50px 60px rgba(22,24,29,.35)); }
      .lid { background: #0d0e11; border-radius: 22px 22px 8px 8px; padding: 18px 18px 22px; box-shadow: inset 0 0 0 1.5px #2a2c33; }
      .lid img { display: block; width: 100%; aspect-ratio: 1440 / 900; object-fit: cover; object-position: top; border-radius: 4px; }
      .base { height: 22px; margin: 0 -46px; background: linear-gradient(#cfcdc9, #a9a7a3); border-radius: 0 0 22px 22px; position: relative; }
      .base::before { content: ""; position: absolute; left: 50%; top: 0; width: 150px; height: 9px; transform: translateX(-50%); background: #9a9894; border-radius: 0 0 10px 10px; }
      .window { position: absolute; left: 1090px; top: 640px; width: 450px; transform: rotateY(-16deg) rotateX(5deg); border-radius: 12px; overflow: hidden; background: #FAFAF8; box-shadow: 0 30px 60px rgba(22,24,29,.32); z-index: 2; }
      .window .bar { height: 26px; background: #E7E5E1; display: flex; align-items: center; gap: 6px; padding: 0 10px; }
      .window .bar i { width: 9px; height: 9px; border-radius: 50%; background: #D3D0CA; }
      .window .bar span { margin-left: 10px; font-size: 11px; color: #5F6268; }
      .window img { display: block; width: 100%; height: 250px; object-fit: cover; object-position: top; }
      .phone { position: absolute; left: 536px; top: 452px; width: 222px; transform: rotateY(-16deg) rotateX(5deg) rotateZ(-1deg); border-radius: 38px; background: #0d0e11; padding: 34px 10px 12px; box-shadow: inset 0 0 0 1.5px #33353c, 0 40px 60px rgba(22,24,29,.4); z-index: 4; }
      .phone img { display: block; width: 100%; aspect-ratio: 390 / 844; object-fit: cover; object-position: top; border-radius: 4px 4px 26px 26px; }
      .phone::before { content: ""; position: absolute; left: 50%; top: 11px; width: 66px; height: 18px; transform: translateX(-50%); background: #0d0e11; border-radius: 12px; z-index: 1; }
    `;
    document.head.appendChild(style);
    document.body.innerHTML = `
      <div class="sheet">
        <div class="spec">
          <p class="eyebrow">MN Interiors · ${title}</p>
          <h1 class="title">${fonts.heading} + ${fonts.body}</h1>
          <p class="meta">Version ${sha} · ${date}</p>
          <p class="aa">Aa</p>
          <div class="pair">
            <div class="h"><small>Headings</small><b>${fonts.heading}</b></div>
            <div><small>Body and buttons</small><b>${fonts.body}</b></div>
          </div>
          <p class="sample-h">Talk to the people who build it</p>
          <p class="sample-b">Call or WhatsApp us, or come to our office and workshop on Sriperumbudur Main Road. Twenty years of kitchens, wardrobes and pooja rooms, built by our own team.</p>
          <p class="glyphs"><span>20+ · 4.9 ★ · 1556</span> &nbsp; +91 98403 84824 · ₹ 1,25,000</p>
        </div>
        ${previewUrl ? `<p class="link">Open the full site: <b>${previewUrl}</b></p>` : ''}
        <div class="scene">
          <div class="laptop"><div class="lid"><img src="/__shots/home-desktop-fold.png"></div><div class="base"></div></div>
          <div class="window"><div class="bar"><i></i><i></i><i></i><span>mninteriors.org/contact</span></div><img src="/__shots/contact-desktop-fold.png"></div>
          <div class="phone"><img src="/__shots/home-phone-fold.png"></div>
        </div>
      </div>`;
  }, { fonts, title, sha, date, previewUrl });
  await page.evaluate(() => Promise.all([...document.images].map((i) => i.decode())));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  await page.screenshot({ path: join(shotsDir, 'mockup.png') });
  await browser.close();
  server.close();

  // 4. Store the pictures in the repo.
  //    full-site.jpg: every section of every page, stacked, at 2x so it stays sharp when zoomed.
  //    full-site-phone.jpg: the same pages on a phone, side by side.
  const S = (f) => `"${join(shotsDir, f)}"`;
  const label = (text, width, out) =>
    sh(`convert -size ${width}x120 xc:'#16181D' -font DejaVu-Sans -pointsize 40 -fill '#FAFAF8' -gravity west -annotate +72+0 "${text}" ${S(out)}`);
  label(`MN Interiors · ${title} · ${fonts.heading} + ${fonts.body}   |   Homepage`, 2880, 'l-home.png');
  label(`Contact page · /contact`, 2880, 'l-contact.png');
  sh(`convert ${S('l-home.png')} ${S('home-desktop-full.png')} ${S('l-contact.png')} ${S('contact-desktop-full.png')} -append -strip -quality 80 -sampling-factor 4:2:0 "${join(OUT, 'full-site.jpg')}"`);
  label(`Homepage (phone)`, 780, 'p-home.png');
  label(`Contact (phone)`, 780, 'p-contact.png');
  sh(`convert ${S('p-home.png')} ${S('home-phone-full.png')} -append ${S('col-home.png')}`);
  sh(`convert ${S('p-contact.png')} ${S('contact-phone-full.png')} -append ${S('col-contact.png')}`);
  sh(`convert -background '#E7E5E1' ${S('col-home.png')} -size 80x1 xc:'#E7E5E1' ${S('col-contact.png')} -gravity north +append -strip -quality 80 -sampling-factor 4:2:0 "${join(OUT, 'full-site-phone.jpg')}"`);
  sh(`convert ${S('mockup.png')} -strip -quality 82 "${join(OUT, 'mockup.jpg')}"`);
  for (const old of ['home-desktop.jpg', 'contact-desktop.jpg', 'home-phone.jpg', 'contact-phone.jpg']) rmSync(join(OUT, old), { force: true });
  console.log(`done: design/font-tests/${slug}/  (${fonts.heading} + ${fonts.body}, ${sha} "${subject}")`);
} finally {
  sh(`git worktree remove --force ${WORK}`);
  rmSync(WORK, { recursive: true, force: true });
}
