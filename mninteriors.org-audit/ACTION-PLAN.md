# MN Interiors: Action Plan

The homepage stays as it is. Every step adds around it.

## Quick wins (days 1–7)

| # | Task | Priority | Surface | Effort | Depends on / unblocks | Verify | Leading indicator |
|---|---|---|---|---|---|---|---|
| Q1 | Fix footer domain: `mninterior.in` to `mninteriors.org` (`src/data/content.ts`) | High | Codebase | Low | — | Footer shows mninteriors.org | — |
| Q2 | Add `public/robots.txt` and `public/sitemap.xml` (`fixes/03`, `03b`) | High | Codebase | Low | Unblocks Q6 | `curl -sI …/robots.txt` returns `text/plain` | Sitemap "Success" in Search Console |
| Q3 | Add business and FAQ JSON-LD to `index.html` (`fixes/01`, `02`) | High | Codebase | Low | — | Rich Results Test detects both | Business name/phone in AI answers |
| Q4 | Add canonical, og:url, og:image (`fixes/03c`) with a real 1200×630 photo | Medium | Codebase | Low | Needs a real photo | WhatsApp link preview shows the image | — |
| Q5 | Cloudflare Redirect Rule: `mninteriors.org/*` to `https://www.mninteriors.org/$1` (301) | High | Hosting/DNS | Low | — | `curl -sI https://mninteriors.org/` returns 301 | — |
| Q6 | Set up Google Search Console (domain property), submit sitemap, inspect `/` | Critical | Off-site | Low | Needs Q2 | URL Inspection says "URL is on Google" | Brand query shows the site |
| Q7 | Google Business Profile: website = `https://www.mninteriors.org/`, same name/address/phone, add services | High | Off-site | Low | Owner login | Profile links to the site | Calls and website clicks in GBP insights |
| Q8 | New title and description for `/` (`fixes/04` row 1) and add "Kundrathur, Chennai" to the hero line (`fixes/05` §2) | Medium | Codebase | Low | — | View source shows the new title | Impressions for "interior designers chennai" |
| Q9 | Convert the 12 photos to WebP at ~1600 px (~150 KB each); add width/height | Medium | Codebase | Medium | — | Full-scroll transfer < 3 MB | Mobile LCP stays < 2.5 s |

## Strategic investments (weeks 2–8)

| # | Task | Priority | Surface | Effort | Depends on / unblocks | Verify | Leading indicator |
|---|---|---|---|---|---|---|---|
| S1 | **Pre-render the site** (`vite-react-ssg` or React Router v7 `prerender`), keeping all current animations | Critical | Codebase | Medium | Unblocks S2–S6 | `curl -s https://www.mninteriors.org/ \| grep -c "Every room"` returns ≥1 | AI crawlers quote the site |
| S2 | Add `public/404.html` so unknown paths return 404 | High | Codebase | Low | Same release as S1 | `/no-such-page` returns 404 | Search Console stops reporting soft 404s |
| S3 | Build 6 service pages from existing homepage parts: `/modular-kitchens`, `/wardrobes`, `/pooja-rooms`, `/tv-units`, `/full-home-interiors`, `/commercial-interiors` | Critical | Codebase | Medium | Needs S1 | Each URL has its own title, H1 and `Service` schema in raw HTML | Impressions per service keyword |
| S4 | Add `/about`, `/contact`, `/privacy-policy` | High | Codebase | Low | Needs S1 | Contact details identical to GBP | Branded clicks |
| S5 | Link the new pages from the homepage without changing its flow (floor plan "designs and prices →", MD "Read our story →", "See all projects →", one footer link row) | High | Codebase | Low | Needs S3/S4 | Every new page reachable within 1 click of `/` | Pages per session |
| S6 | `/projects` hub plus 3–6 case studies, **real photos only** | High | Codebase + client photos | Medium | Client confirms photos | Each case study shows place, scope and real photos | Time on page, enquiries from project pages |
| S7 | Cost guides: "Modular kitchen cost in Chennai", "2BHK / 3BHK interior cost in Chennai" (1–2 a month) | Medium | Codebase | Medium | Needs S1 | Guides answer the question in the first 2 sentences | Impressions on cost queries |
| S8 | 3–5 area pages, each built around a real local job | Medium | Codebase | Medium | Needs S6 | Each has unique project content, not a swapped city name | Local-pack and organic impressions per area |
| S9 | Directory citations with identical details (Justdial, Sulekha, IndiaMART, Houzz India), one a week | Medium | Off-site | Low | Q7 | Same name/address/phone on each | Brand query shows several profiles |

Order: **Q1–Q9 → S1 + S2 (one release) → S3–S5 (one release) → S6 → S7–S9 ongoing.**

## 30-day recheck protocol: 2027-01-01

1. `curl` checks from `fixes/README.md`: robots 200 text/plain, sitemap XML, unknown path 404, apex 301 to www.
2. `curl -s https://www.mninteriors.org/modular-kitchens | grep -i "<h1"` shows real text in raw HTML.
3. Rich Results Test on `/` and one service page: `HomeAndConstructionBusiness`, `FAQPage`, `Service` and `BreadcrumbList` detected, 0 errors.
4. Search Console: all sitemap URLs "Indexed"; 0 "Soft 404".
5. Re-run these searches and note whether mninteriors.org appears:
   - "MN Interiors Kundrathur"
   - "mninteriors.org"
   - "interior designers kundrathur"
   - "modular kitchen designers chennai MN Interiors"
   - "pooja room interior chennai"
   - "2BHK interior cost chennai"
6. Success thresholds: brand query shows the site in the top 3; at least 8 of 10 core URLs indexed; mobile full-scroll transfer under 3 MB; GBP website clicks are rising.
