# Site structure and sitemap plan: mninteriors.org

Updated 2026-12-07. Business type: local service business (interior design, carpentry and joinery workshop in Kundrathur, Chennai). Main conversions: phone calls, WhatsApp, and the enquiry form.

## What is in the sitemap today

`sitemap.xml` is generated at build time from `src/routes.ts` (`scripts/prerender.mjs`); since 2026-12-18 it lists `/` and `/contact`. `public/robots.txt` allows all crawlers and points to the sitemap. To add a page, add it to `src/routes.ts`: it then gets pre-rendered HTML and a sitemap entry automatically.

Pages are added to the sitemap **only once they exist**. A URL qualifies when it:

- serves its own HTML at build time (pre-rendered), so crawlers don't receive the empty `<div id="root">`. The homepage is pre-rendered since 2026-12-18 (`scripts/prerender.mjs`); new routes need the same treatment;
- returns 200, has its own `<title>`, H1 and description, and a self-referencing canonical tag;
- is not a `#section` anchor. Sitemaps ignore fragments, so `#services` and `#faq` never go in.

Until pre-rendering exists, any other path returns the homepage. Listing those paths would make Google see duplicates or soft 404s, so the sitemap stays at one URL.

## Planned architecture, ordered by leads per page

The order puts high-intent searches first ("modular kitchen near me", "interior designers Kundrathur"). Those are the searches that turn into calls.

| Phase | URL | Targets | Lead role | Status |
| --- | --- | --- | --- | --- |
| Now | `/` | interior designers Kundrathur / Chennai, brand | Main landing page, call and WhatsApp | Live |
| 1 | `/services/modular-kitchens` | modular kitchen Chennai, Kundrathur, near me | Highest-volume service | Awaiting client approval |
| 1 | `/services/wardrobes` | wardrobe manufacturers Chennai, sliding wardrobe | Workshop-built, strong margin | Awaiting client approval |
| 1 | `/services/full-home-interiors` | 2BHK / 3BHK interior Chennai, interior cost | Highest-value jobs | Awaiting client approval |
| 1 | `/services/pooja-units` | pooja unit design Chennai | Niche, weak national competition | Awaiting client approval |
| 1 | `/contact` | MN Interiors Kundrathur, directions | Name, address and phone for Google; separates this firm from the Indore "MN Interiors" | Awaiting client approval |
| 2 | `/projects` and `/projects/<slug>` | room + area queries, image search | Proof of real work; one page per real project | Needs real photos |
| 2 | `/interior-cost-chennai` | price per sq ft, 2BHK cost | Captures people comparing prices before they call | Needs published price ranges |
| 2 | `/about` | brand, trust | Founder, workshop, since 2004 | Needs names and photo |
| 2 | `/services/tv-units-living`, `/services/shop-interiors` | TV unit design, shop interiors Chennai | Wider service coverage | Optional |
| 3 | `/areas/kundrathur`, then porur, pallavaram, tambaram, pammal, mangadu, iyyappanthangal, anakaputhur | interior designers + locality | Local map-style searches | Only with 2+ real projects per area |

That is about 20 URLs at full build-out, far below the 30-page location warning and the 50-page hard stop. Each area page needs at least 500 words, roughly 40% of them unique: local projects, travel time from the workshop, and local building types. Pages that only swap the city name get filtered.

Not planned: `/blog` until the service pages exist; `/reviews` (reviews stay on the homepage and the Google Business Profile); `/emergency` (not applicable).

## Sitemap rules as pages are added

- One `sitemap.xml` is enough. It never needs an index file at this size (the limit is 50,000 URLs).
- `<lastmod>` is the date of the page's last real content change, not a design or footer edit. Never set every page to the build date.
- Leave out `<priority>` and `<changefreq>`; Google ignores them.
- Use HTTPS only, on the apex host `https://mninteriors.org/`, never `www.`.
- Generate the file from the route list at build time, so it cannot drift from the real pages.
- Leave out the image extension until real project photos replace the generated images.

## Fixes the sitemap depends on

| Issue (checked 2026-12-07) | Fix |
| --- | --- |
| `www.mninteriors.org` serves the site with 200 instead of redirecting | Cloudflare redirect rule: 301 from www to `https://mninteriors.org` |
| ~~No canonical tag~~ | Done: canonical on the homepage; add one per page as pages are built |
| ~~Unknown paths return the homepage with 200~~ | Done (2026-12-18): `public/404.html`; Cloudflare Pages serves it with a 404 status |
| ~~`/assets/aistudio/…` design document is public~~ | Done: folder deleted |
| Not indexed | Verify the domain in Google Search Console and Bing Webmaster Tools, then submit `https://mninteriors.org/sitemap.xml` |
