# Implementation roadmap: MN Interiors

Written 2026-12-18. Four phases over 12 months. Owner: **Dev** = website work (Claude can do this), **Client** = the business.

This roadmap replaces the SEO parts of `plans/seo-audit/ACTION-PLAN.md`. Design items there (layout, headline wrapping, pink cards) still apply and should be done alongside the page work.

## Already done (Dec 2026)

- ✅ Homepage pre-rendered: real HTML for Google, Bing and AI assistants
- ✅ HomeAndConstructionBusiness + FAQPage schema (one address source in `content.ts`)
- ✅ robots.txt, sitemap.xml, canonical, favicons, 404 page with a real 404 status
- ✅ Social preview image, `lang="en-IN"`, self-hosted fonts, responsive WebP photos
- ✅ Private design files removed; footer domain fixed; http → https redirect
- ✅ Search Console set up (per client)

---

## Phase 1: Foundation (weeks 1–4, January 2027)

Goal: **measure leads** and make the business findable and consistent.

| # | Task | Owner | Done when |
| --- | --- | --- | --- |
| 1.1 | Confirm the **PIN**; update `BUSINESS_ADDRESS` | Client → Dev | One correct address everywhere |
| 1.2 | **Analytics**: Cloudflare Web Analytics or GA4 + click events for call, WhatsApp, form | Client (turn on) + Dev (events) | Leads per page visible |
| 1.3 | Lead sheet (source, need, quoted, won, value) | Client | Filled for every enquiry |
| 1.4 | **Claim / optimise the Google Business Profile**: categories (Interior designer + Kitchen remodeler, Carpenter, Furniture maker), services, hours, WhatsApp, website = mninteriors.org, 10+ real photos | Client (Dev can write the text) | Profile name/address/phone matches the site exactly |
| 1.5 | Cloudflare **www → apex 301** redirect | Client | www.mninteriors.org redirects |
| 1.6 | **Bing Webmaster Tools** (import from Search Console); submit the sitemap in both | Client | Both show the sitemap read |
| 1.7 | Homepage **title + H1** to target Kundrathur / Chennai | Dev (after approval) | Live |
| 1.8 | ✅ **Multi-page pre-rendering**: pages listed in `src/routes.ts`; `scripts/prerender.mjs` writes one HTML file per page with its own title, description, canonical and JSON-LD, plus `sitemap.xml` from the same list | Dev | Done 2026-12-18 |
| 1.9 | ✅ `/contact` page (address, phone, WhatsApp, hours, map, next steps, visit FAQs; ContactPage + BreadcrumbList schema) | Dev | Done 2026-12-18 |
| 1.10 | Schema additions once confirmed: opening hours, geo, `sameAs` (Business Profile + socials) | Dev | Passes the Rich Results Test |

**Exit check:** analytics live · Business Profile linked · 2 pages indexed · PIN correct.

## Phase 2: Core pages (weeks 5–12, February–March 2027)

Goal: **pages that rank for the main services, and proof of real work.**

| # | Task | Owner | Needs |
| --- | --- | --- | --- |
| 2.1 | `/services/modular-kitchens` | Dev | Kitchen photos, price range |
| 2.2 | `/services/full-home-interiors` | Dev | Projects, package ranges |
| 2.3 | `/services/wardrobes` | Dev | Photos, prices |
| 2.4 | `/projects/` gallery + 4–6 project pages; image pipeline for new photos | Dev | 8–12 real projects |
| 2.5 | `/interior-cost-chennai` cost guide | Dev | Agreed price ranges |
| 2.6 | Replace AI photos on the homepage with real ones | Dev | Real photos |
| 2.7 | Header/footer navigation to real pages; internal links per SITE-STRUCTURE | Dev | |
| 2.8 | **Citations**: Justdial, Sulekha, IndiaMART (claim or clean up), Houzz India, Bing Places, Apple Business Connect, Facebook, Instagram. Same name/address/phone everywhere | Client (Dev can prepare the text) | 10 listings |
| 2.9 | Review routine: WhatsApp link after every handover | Client | +5 reviews a month |

**Exit check:** 10–12 pages indexed · first service searches on page 1–2 · map top 10 for Kundrathur.

## Phase 3: Scale (weeks 13–24, April–June 2027)

Goal: **more searches and areas covered, more trust.**

| # | Task | Owner |
| --- | --- | --- |
| 3.1 | `/services/pooja-units`, `/services/tv-units-living`, `/services/shop-interiors` | Dev |
| 3.2 | `/about` (MD, team, workshop) | Dev + Client |
| 3.3 | `/areas/kundrathur`, then the next area with 2+ real projects | Dev + Client |
| 3.4 | First 2 guides (plywood, kitchen finishes) | Dev + Client |
| 3.5 | Earned links: plywood/hardware brands' dealer or fabricator pages, builders you've worked with, local associations | Client |
| 3.6 | Before/after sliders and finish close-ups on project pages | Dev |
| 3.7 | Monthly Search Console review: double down on searches at positions 5–15 | Dev |
| 3.8 | Check AI visibility: ask ChatGPT, Perplexity and Gemini "best interior designers in Kundrathur" | Dev |

**Exit check:** 18–20 pages indexed · map top 3 for Kundrathur · 15 page-1 searches · 2× baseline enquiries.

## Phase 4: Authority (months 7–12, July–December 2027)

| # | Task | Owner |
| --- | --- | --- |
| 4.1 | 1 area page + 1 guide a month (CONTENT-CALENDAR) | Dev + Client |
| 4.2 | Get listed on "best interior designers in Chennai" lists (YourStory-type roundups, local blogs) | Client |
| 4.3 | Local features: Instagram/YouTube home tours, Tamil home-decor creators | Client |
| 4.4 | Tamil versions of the top 2 service pages, if Search Console shows Tamil searches | Dev |
| 4.5 | Re-run the full SEO audit with real crawl + field data | Dev |
| 4.6 | Refresh the cost guide with 2028 prices | Dev + Client |

**Exit check:** 25+ pages · map top 3 in 4+ areas · 40 page-1 searches · 4× baseline enquiries · 130+ reviews.

---

## Dependencies

```
PIN confirmed ──► Business Profile + citations (same name/address/phone)
Analytics ──► every later decision (which pages earn money)
Multi-route pre-rendering ──► every new page
Real photos ──► project pages ──► service pages ──► area pages
Price ranges ──► cost guide + service price sections
```

## Resources

| Who | Effort |
| --- | --- |
| Dev (website) | Phase 1 ≈ 3–4 days; then ≈ 1–2 days per service/area page; ≈ 1 day per guide |
| Client | ≈ 30 min a week (photos, reviews, lead sheet) + a photo shoot of 8–12 projects + 1 hour to agree prices |
| Paid tools | None required. Optional: DataForSEO for one round of competitor keyword data |
