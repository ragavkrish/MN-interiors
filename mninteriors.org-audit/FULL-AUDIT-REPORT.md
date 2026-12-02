# MN Interiors: SEO Audit and Page Plan

**Site:** https://www.mninteriors.org/ · **Date:** 2026-12-02 · **Business type:** local service business, hybrid (office and workshop in Kundrathur, Chennai; site visits across Tamil Nadu), residential and commercial interiors

## 1. Executive verdict

**SEO Health Score: 43 / 100.**

The homepage is a good sales page: one clear story, strong proof (4.9★ from 71 reviews, 1556+ homes, 10-year warranty, own workshop), and it is fast on a phone. But to Google it is **one URL trying to rank for everything**, and that URL arrives as an empty shell that only fills in after JavaScript runs.

There is no robots.txt, no sitemap, no structured data and no canonical, and every made-up address (`/anything`) returns the homepage with status 200.

**The single biggest lever** is to turn the site into **10 real pages**: keep the homepage exactly as it flows today, and add one page per service plus Projects, About and Contact, each shipped as pre-rendered HTML. The homepage then links into them from places that already exist, so its flow does not change.

**Top 3 blockers**
1. The raw HTML has no content (`<div id="root"></div>`). Google can render JavaScript, but slowly and not always, and link previews and most AI crawlers see nothing.
2. A single page cannot rank for "modular kitchen Chennai", "pooja room designs", "wardrobe designers" and "2BHK interiors" at once. Competitors have a page for each.
3. The site has no robots.txt, no sitemap.xml and no schema, and the footer shows the wrong domain (`mninterior.in`, which doesn't resolve).

## 2. How many pages, and how to add them without breaking the flow

### The answer: 10 now, then grow only where there is real material

| # | URL | Purpose | Source of content (already on the site) |
|---|---|---|---|
| 1 | `/` | **Unchanged** homepage: the flow the client likes | as today |
| 2 | `/modular-kitchens` | Rank for kitchen searches | Floor plan "Kitchen" panel, kitchen showcase item, FAQ |
| 3 | `/wardrobes` | Wardrobe searches | Floor plan "Bedroom" panels |
| 4 | `/pooja-rooms` | Pooja room / mandir searches | Floor plan "Pooja" panel |
| 5 | `/tv-units` | TV unit / feature wall searches | Floor plan "Living" panel |
| 6 | `/full-home-interiors` | 2BHK / 3BHK / villa interiors | "Homes we have finished", booking option |
| 7 | `/commercial-interiors` | Commercial spaces | Commercial project card, R&D Enterprises review |
| 8 | `/projects` | Portfolio hub (case studies later) | Work showcase + finished homes |
| 9 | `/about` | Trust: MD, carpenters, workshop | MD section, "own workshop" claims |
| 10 | `/contact` | Address, map, hours, phone (must match Google Business Profile) | Footer and FAQ |
| — | `/privacy-policy`, real `404` | Utility. The enquiry form collects names and phone numbers | new |

**Later, only with real material:**
- **3–6 project case studies** (`/projects/<area>-<type>`), one per real job with real photos.
- **3–5 area pages** (for example Kundrathur, Porur, Tambaram, Sriperumbudur), each with a real project from that area. Ten near-identical "interior designer in X" pages would be treated as doorway pages, so don't make them.
- **Cost guides**, one or two a month: "modular kitchen cost in Chennai", "2BHK interior cost". These are the questions Chennai competitors rank for (§5).

### Why the homepage flow doesn't change

Each new page is reached from a spot the visitor already passes, as a quiet text link next to the existing button. No new sections, no extra menu items:

| Homepage spot (top to bottom) | Today | Add |
|---|---|---|
| Navbar | Our work · Services · Reviews · FAQ | **Nothing.** On inner pages the same four links go to `/#our-work` and so on |
| Hero | Quote and WhatsApp buttons | nothing |
| Recent work (showcase) | "Enquire about a similar design" | small "See all projects →" under the heading; "View project →" per item once case studies exist |
| Services floor plan | "Get a quote for kitchens" | text link beside it: "Kitchen designs and prices →" to `/modular-kitchens` (and so on per room). "Commercial spaces too →" goes to `/commercial-interiors` |
| Homes we have finished | 3 cards | "See all projects →" |
| Reviews | — | nothing |
| MD message | — | "Read our story →" to `/about` |
| FAQ | answers | link inside the relevant answer (warranty → `/about`, areas → `/contact`) |
| Footer | contact block | **one new row of links**: Services (6) · Projects · About · Contact · Privacy |

Each service page reuses the homepage's own parts (floor-plan panel, showcase card, review, FAQ, the same booking form), so the inner pages look and feel like the homepage.

### The technical change that must come first

New routes in today's setup would also be empty shells. Before adding pages, switch the build to **pre-rendering**: each URL becomes its own HTML file with the text already in it, and React still takes over for the animations. Options for this Vite + React site, in order of fit:

1. **`vite-react-ssg`**: smallest change. Add routes, and the build writes one HTML file per route. The GSAP effects keep working because they already load inside `useEffect`.
2. **React Router v7** with `prerender` in its config: more structure, a good fit if the site will grow to 20+ pages.

Either way it is still static hosting on Cloudflare: no server to run, no cost change.

## 3. Coverage and data limitations

| Item | Status |
|---|---|
| Pages crawled | 1 HTML page. Every path returns the same homepage (no internal page links exist) |
| Sitemap URLs | 0 (`/sitemap.xml` returns the homepage HTML) |
| Rendering | Playwright Chromium, desktop 1440×900 and Pixel 7, through this sandbox's proxy |
| Plugin crawler, keyword discovery, transport check | **Not run.** The SEO plugin's network tools refuse this sandbox's local proxy, so the same checks were done with `curl` and Playwright |
| Google Search Console, GA4, CrUX field data | Unavailable (no credentials). Performance numbers are one lab run, not real-user data |
| Keyword volumes and difficulty | Unmeasured (no paid keyword tool). Opportunities below are inferred from what ranks today |
| Backlinks | Not measured |
| Google Business Profile | Not accessible. Rating and review count are taken from the site's own claims |

## 4. Weighted score breakdown

| Category | Weight | Score | Points | Main reason |
|---|---|---|---|---|
| Technical SEO | 22% | 35 | 7.7 | Empty raw HTML, soft 404s on every path, no robots/sitemap/canonical, apex host not redirected |
| Content quality | 23% | 60 | 13.8 | Clear, specific copy with real proof; but showcase photos look generated, wrong domain in footer, no city named |
| On-page SEO | 20% | 50 | 10.0 | Good single H1 and headings; one URL targets every service; title has no searchable place or service phrase |
| Schema / structured data | 10% | 5 | 0.5 | None |
| Performance (lab) | 10% | 60 | 6.0 | LCP ~1.0 s mobile, CLS 0; but 9.5 MB of JPEGs on a full scroll |
| AI search readiness | 10% | 25 | 2.5 | No text without JS, no llms.txt, no entity markup, brand not found in search |
| Images | 5% | 40 | 2.0 | 12 photos at 670–900 KB each, JPEG only; alt text is good |
| **Total** | 100% | | **42.5 → 43** | |

## 5. Keyword opportunities and questions

*Search volumes are not measured, so they are left blank. "Who ranks" is from web searches run on 2026-12-02.*

| Keyword | Intent | Who ranks now | Opportunity | Target page |
|---|---|---|---|---|
| interior designers in chennai | Commercial | HomeLane, Livspace, DesignCafe, directories | Medium (big brands) | `/` |
| interior designers kundrathur | Commercial, local | Quikr/IndiaMART directories only | **High**: no strong local site | `/` + `/contact` |
| interior designers porur | Commercial, local | HomeLane area page, Lamek Interiors area page | High | area page later |
| modular kitchen chennai | Transactional | IndiaMART listings, Asian Paints, Nexshaa | High | `/modular-kitchens` |
| modular kitchen designers near me | Transactional | map pack + directories | High (needs GBP) | `/modular-kitchens` |
| L shaped modular kitchen design | Informational/commercial | Nexshaa, magazines | Medium | `/modular-kitchens` |
| modular kitchen cost chennai | Commercial research | Livspace, DesignCafe, NoBroker | High | guide |
| wardrobe designers chennai | Transactional | directories | High | `/wardrobes` |
| sliding wardrobe design | Informational | magazines | Medium | `/wardrobes` |
| pooja room designs | Informational | magazines, Pinterest | Medium | `/pooja-rooms` |
| pooja room interior chennai | Transactional | directories | High | `/pooja-rooms` |
| wooden mandir for home chennai | Transactional | e-commerce | Medium | `/pooja-rooms` |
| tv unit design chennai | Transactional | directories | High | `/tv-units` |
| 2bhk interior design cost chennai | Commercial research | Livspace, NoBroker, Tint Tone & Shade, LiveHomes | High | guide + `/full-home-interiors` |
| 3bhk interior design chennai | Commercial | brands | Medium | `/full-home-interiors` |
| full home interiors chennai | Transactional | brands | Medium | `/full-home-interiors` |
| commercial interior designers chennai | Transactional | directories, agencies | Medium | `/commercial-interiors` |
| interior designer with 10 year warranty chennai | Commercial | HomeLane, Lamek | Medium (proof) | `/about` |
| MN Interiors (brand) | Navigational | **site not found** for brand searches | **Critical** (§7) | `/` |

**Questions buyers ask (answered on the site?):**

| Question | On site? | Where it should live |
|---|---|---|
| How much does a modular kitchen cost in Chennai? | No | guide, linked from `/modular-kitchens` |
| What is the 2BHK / 3BHK interior cost in Chennai? | No | guide + `/full-home-interiors` |
| Which plywood/laminate is best for Chennai humidity? | No | `/modular-kitchens` FAQ |
| How long does a full home interior take? | No | `/full-home-interiors` FAQ |
| What does the 10-year warranty cover? | **Yes** (FAQ) | keep, link to `/about` |
| Is the site visit free? | **Yes** (FAQ) | keep |
| Do you work outside Chennai? | **Yes** (FAQ) | `/contact` |

## 6. Competitor snapshot and content gaps

Selected from the sites that appeared across the kitchen, Porur and cost searches:

| Dimension | MN Interiors | Lamek Interiors (Keelkattalai) | Nexshaa Interiors | HomeLane / Livspace |
|---|---|---|---|---|
| Service pages | 0 (one long page) | per-service | per-service, e.g. modular kitchen Chennai | many |
| Area pages | 0 | yes, e.g. `/interiors/porur/` | mentions Porur, Velachery, Tambaram | one per locality |
| Cost guides | 0 | — | — | yes, they rank for cost queries |
| Own workshop / warranty proof | **Strong** | 10-yr warranty claim | — | 10-yr warranty, 45-day delivery |
| Real reviews | **4.9★ / 71 (claimed)** | — | — | aggregated |

**Content gaps by priority**
1. **Missing:** service pages (6). Critical, bottom of funnel.
2. **Missing:** real project proof with real photos. High.
3. **Missing:** cost guides for kitchen and 2BHK/3BHK. High, middle of funnel.
4. **Missing:** about/workshop page. Medium; the MD section already holds the core of it.
5. **Missing:** area pages. Medium, and only with real local jobs.

## 7. AI search readiness, entity check and off-site consistency

- **Crawlers:** no robots.txt, so nothing is blocked, but there is nothing to read without JavaScript. GPTBot, ClaudeBot and PerplexityBot generally do not run JavaScript, so they see an empty page.
- **llms.txt:** missing (returns the homepage HTML). Optional; pre-rendering matters much more.
- **Search and entity check (web searches, 2026-12-02):**

| Query | Site appeared? | What showed instead |
|---|---|---|
| "MN Interiors Kundrathur interior designers" | No | Kundrathur directories; an unrelated "MN Interior Design Studio" in Indore |
| "mninteriors.org" | No | Unrelated US firms (M.N'Teriors, Arkansas) |
| "modular kitchen Kundrathur Porur interior designers" | No | Lamek, HomeLane, IndiaMART |
| "2BHK interior cost Chennai" | No | Livspace, NoBroker, DesignCafe |

  The site is new on this domain and may simply not be indexed yet. Confirm in Google Search Console with a `site:mninteriors.org` check and URL Inspection.

- **Name and fact consistency:**
  - Footer domain says `mninterior.in`; the site is `mninteriors.org`.
  - `metadata.json` (not served) still says "Kalaigar Interiors, since 2004, 22 years, 15-year guarantee"; the site says 20+ years and a 10-year warranty.
  - The Google Business Profile website link and its name/address/phone need checking against the site (owner login required).

## 8. Top inline fixes (full files in `fixes/`)

**1. robots.txt and sitemap** (`public/robots.txt`, `public/sitemap.xml`)
```
User-agent: *
Allow: /
Sitemap: https://www.mninteriors.org/sitemap.xml
```

**2. Business schema in `index.html`** (`fixes/01-organization-schema.jsonld`)
`HomeAndConstructionBusiness` with name, phone and full Kundrathur address. It omits ratings, hours and coordinates until confirmed.

**3. FAQ schema** (`fixes/02-faqpage-schema.jsonld`), built word for word from the 6 live FAQs. Google no longer shows FAQ rich results for most sites, but the markup still helps AI answers quote the FAQs accurately.

**4. Canonical and og tags** (`fixes/03c-head-tags.html`): canonical, og:url, og:image (needs a real photo first).

**5. Footer domain**: in `src/data/content.ts`, change `website: 'mninterior.in'` to `'mninteriors.org'`.

## 9. Category findings

### Technical SEO (35)
**What works:** HTTPS with a single-hop redirect from http://www; served by Cloudflare over HTTP/2 and HTTP/3; `lang="en"`; viewport tag; `nosniff` and a referrer policy are set.

| Severity | Finding | Evidence | Fix |
|---|---|---|---|
| Critical | No content in the HTML Google first downloads | raw HTML is 35 KB with `<div id="root"></div>`, 0 words | Pre-render (§2) |
| High | Soft 404s: every path returns the homepage with status 200 | `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/this-page-does-not-exist` all return 200 text/html, 35,078 B | Real files + `404.html` together with pre-rendering |
| High | No robots.txt or sitemap | as above | `fixes/03-robots.txt`, `03b-sitemap.xml` |
| High | Two hosts serve the site | `https://mninteriors.org/` returns 200, no redirect to www | Cloudflare Redirect Rule, 301 to www |
| Medium | No canonical tag | none in HTML or rendered DOM | `fixes/03c-head-tags.html` |
| Low | No HSTS or CSP headers | response headers | Cloudflare: turn on HSTS |

### Content quality (60)
**What works:** specific, plain-language copy; concrete proof (workshop, 10-year warranty, 1556+ homes, 4.9★/71); MD message; 6 useful FAQs; three named customer reviews quoted from Google; about 1,150 words on the page.

| Severity | Finding | Fix |
|---|---|---|
| High | Most project photos have generated-image filenames (`luxury_service_*`, `real_chennai_*` with numeric timestamps), shown under "Homes we have finished" and "Recent work". If they aren't real jobs, that's a trust and Google-guidelines risk, and Google Business Profile photos will contradict them | Replace with real site photos before building `/projects` (**to confirm with client**) |
| Medium | The city is never named in the hero; the copy says "Tamil Nadu" everywhere, but the business and most buyers are in Chennai | `fixes/05` §2 |
| Medium | Wrong domain in footer | `fixes/05` §1 |

### On-page SEO (50)
**What works:** exactly one H1; logical H2/H3 order; descriptive title (63 characters) and meta description (163 characters, slightly long, may be cut off); `#` anchors for each section.

| Severity | Finding | Fix |
|---|---|---|
| High | One URL is trying to rank for six services | Service pages (§2) |
| Medium | Title "MN Interiors — 20 Years of Interior Craftsmanship in Tamil Nadu" has no service or place phrase people search for | `fixes/04` |
| Low | Navigation links are anchors only, so there are no internal links for Google to follow | Footer link row (§2) |

### Schema (5)
No JSON-LD. Add `HomeAndConstructionBusiness` and `FAQPage` now. Add `Service` on each service page, `BreadcrumbList` on inner pages, and later `ImageObject` for real project photos. **Do not** add `aggregateRating` from Google reviews: Google doesn't allow self-serving review markup for local businesses.

### Performance, lab (60)
| Metric | Desktop | Mobile (Pixel 7) |
|---|---|---|
| LCP | 1.6 s (hero image) | 1.0 s |
| CLS | 0.011 | 0.000 |
| Total transfer after full scroll | 9.5 MB | 9.5 MB |
| JavaScript | 198 KB | 198 KB |
| Requests | 20 | 20 |

The first view is fast because images below it load lazily (15 of 18). The cost comes later: each scroll pulls in 670–900 KB photos, which hurts on Indian mobile data. Convert to WebP or AVIF at about 1600 px wide (about 120–200 KB each) and add `width`/`height` to the 6 images missing them.

### Images (40)
12 photos at 670–900 KB, JPEG only, no responsive `srcset`. Alt text is good: active images have descriptive alt text, and duplicates and thumbnails correctly use `alt=""`. No og:image, so WhatsApp and Facebook link previews show no picture. That matters for a business that gets enquiries over WhatsApp.

### AI search readiness (25)
See §7. Pre-rendering fixes most of it. Then add schema, consistent business details everywhere, and the cost-guide content AI answers draw from.

### Supplementary: visual and mobile
Above the fold on desktop and mobile is clear: rating, headline, both call-to-action buttons and the phone number are visible without scrolling, and there's no sideways scroll. 11 links are shorter than 24 px tall (the top-bar phone link, the navbar text links, footer links). That passes Google's mobile checks, but add padding to the top-bar phone link because it is the main action on a phone. Screenshots are in `screenshots/`.

### Supplementary: search experience
The search results for every money keyword show **service-specific pages and local directories**, not one-page brochures. A buyer searching "pooja room interior Chennai" expects pooja room photos, prices and a quote button on one screen. The homepage makes them scroll past kitchens first. That mismatch is the reason for the service pages, not page count for its own sake.

---
Files: `ACTION-PLAN.md` · `audit-data.json` · `fixes/` · `screenshots/` · `raw/`
