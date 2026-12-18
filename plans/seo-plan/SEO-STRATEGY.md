# SEO Strategy: MN Interiors (mninteriors.org)

Written 2026-12-18. This plan turns a one-page site into a site that brings in enquiries. It builds on the audit in `plans/seo-audit/` and does not repeat it.

**Companion files:** [COMPETITOR-ANALYSIS.md](COMPETITOR-ANALYSIS.md) · [SITE-STRUCTURE.md](SITE-STRUCTURE.md) · [CONTENT-CALENDAR.md](CONTENT-CALENDAR.md) · [IMPLEMENTATION-ROADMAP.md](IMPLEMENTATION-ROADMAP.md)

---

## 1. The short answer

> **What must be done?** Turn one page into about 20 real pages: one per service, one per real project, a cost guide, an about page and a contact page, and later one page per nearby area that has real work behind it. Each page should target the words people actually type into Google.
>
> **How do you rank?** For an interior workshop, most enquiries come from Google Maps ("interior designers near me"), not the blue links. Rankings there come from your **Google Business Profile, reviews and real photos**. Rankings in the normal results then come from the pages above. The website and the Business Profile have to work together.
>
> **How does it make money?** Every page ends with call, WhatsApp and free site visit buttons. Tracking those clicks shows which pages and searches turn into jobs, so effort goes where the money is.

No tool or agency can promise the number 1 spot. Local workshops can realistically get **top 3 in the map results for Kundrathur and its neighbouring areas**, and **page 1 for "service + area" searches** such as "modular kitchen Kundrathur" or "pooja unit design Chennai". The competition for those searches is weak today: mostly IndiaMART and Quikr listings rather than real local firms (see the competitor file).

---

## 2. Discovery

| Item | Finding |
| --- | --- |
| Business | Interior design + own carpentry workshop, Kundrathur (Kavanur), Chennai. 20+ years, 10-year warranty, 4.9★ Google rating. Kitchens, wardrobes, pooja units, TV units, full homes, shops |
| Business type | Local service business with a workshop visitors can come to, which also travels to sites across southwest Chennai |
| Customers | Homeowners in new or renovated flats and independent houses (2BHK/3BHK/villas) in Kundrathur, Porur, Pallavaram, Tambaram, Pammal, Anakaputhur, Mangadu, Iyyappanthangal; small shop owners |
| How customers convert | Phone call, WhatsApp, free site visit, then estimate. The enquiry form already sends to WhatsApp |
| Site today | 1 URL (`/`). Pre-rendered, with LocalBusiness + FAQ schema, sitemap, robots.txt and a 404 page (done 2026-12-18). Not yet indexed by Google when last checked |
| Biggest gaps | Only 1 page · **no analytics, so leads can't be measured** · AI-generated photos · Business Profile not linked to the site · PIN not confirmed (600089 or 600069) · title targets "Tamil Nadu" rather than Chennai or Kundrathur |
| Brand risk | Other "MN Interiors" exist (an Indore studio on Houzz, an "M2N Interiors" in Mogappair). A consistent name, address and phone everywhere tells Google which one is yours |

---

## 3. Where the money comes from

Search brings visitors, pages turn them into calls, and calls turn into jobs. Measure every step:

```
Search impressions → clicks to site / Maps profile → calls + WhatsApp + form → site visits → signed jobs → revenue
      (Search Console)        (GA4 / Cloudflare + GBP insights)   (click events)        (your notebook / sheet)
```

**Worked example. These are placeholder numbers; replace them with your own:**

| Step | Example | Where the number comes from |
| --- | --- | --- |
| Enquiries from search per month | 30 | Call and WhatsApp click tracking + Business Profile calls |
| Become site visits | 50%, so 15 | Your records |
| Become signed jobs | 30%, so ~4–5 | Your records |
| Average job value | ₹2–3 lakh (kitchen + wardrobes) | Your records |
| **Monthly revenue from search** | **≈ ₹9–13 lakh** | |

Once the real conversion rates are known (2–3 months of tracking), this table tells you what one extra ranking page or 10 more reviews is worth. Keep a simple sheet: date, name, how they found you, what they wanted, quoted, won or lost, value.

**Pages ranked by expected money per page:**

1. Google Business Profile (the "near me" and map searches, so the most calls)
2. Modular kitchens page (most-searched service, most frequent job)
3. Full home interiors page (fewest jobs, highest value)
4. Wardrobes page
5. Cost guide (catches people comparing prices just before they call)
6. Pooja units page (a niche the national brands cover poorly; a Chennai speciality)
7. Area pages (one per locality with real projects)
8. Project pages (proof that turns a visitor into a caller)

---

## 4. Keyword strategy (what each page targets)

Volumes are not quoted: no keyword tool was connected. Once Search Console and Bing have data (2–4 weeks after indexing), replace the estimates with real queries.

| Group | Example searches | Competition today | Page |
| --- | --- | --- | --- |
| Near me / map | interior designers near me, carpenter near me, modular kitchen near me | Google Maps top 3 | Business Profile + homepage |
| Kundrathur | interior designers in Kundrathur, modular kitchen Kundrathur, interior decorators Kavanur | **Weak**: Quikr and IndiaMART listings, no real local firm | Homepage + `/areas/kundrathur` |
| Nearby areas | interior designers Porur / Pallavaram / Tambaram / Pammal / Mangadu | Medium: HomeLane area pages, small firms with templated area pages | `/areas/<area>` (only with real projects) |
| Service + Chennai | modular kitchen Chennai, wardrobe manufacturers Chennai, pooja unit design Chennai, TV unit design Chennai, shop interiors Chennai | Hard for the broad terms (HomeLane, Livspace, DesignCafe, Asian Paints); medium for longer searches | `/services/<service>` |
| Cost | modular kitchen cost per sq ft Chennai, 2BHK interior cost Chennai, wardrobe price per sq ft | Medium: national brand guides and blogs, published ranges vary widely (₹1,200–6,000/sq ft) | `/interior-cost-chennai` |
| Materials / how-to | BWP vs MR plywood, laminate vs acrylic kitchen, best plywood for Chennai humidity | Medium, slow to rank | Guides (Phase 3) |
| Brand | MN Interiors Kundrathur | The Indore "MN Interiors" shows up today | Homepage + Business Profile + `sameAs` links |

**Homepage change (quick win):** the title and H1 say "Tamil Nadu". Searchers type "Chennai" and their area. Proposed title: *Interior Designers in Kundrathur, Chennai | MN Interiors, 20 Years*. Needs your approval.

---

## 5. Content and trust (E-E-A-T)

Google, and people, trust pages that show **real experience**:

| Need | Why | Who provides it |
| --- | --- | --- |
| **Real project photos** (8–12 finished homes, several angles each) | The current photos are AI-generated and captioned with real areas. That is the single biggest trust risk. Project, service and area pages all depend on real photos | Client (phone photos are fine if well lit) |
| Founder story (SM. Samy is already named on the homepage), team names, workshop photos, the year founded | Shows who does the work | Client |
| Published price ranges | The cost guide converts best when it gives honest numbers | Client decides the ranges |
| Brands used (plywood, hardware), **only if true** | Specific, checkable detail | Client |
| Reviews: a WhatsApp review link after every handover, and a reply to every review | Review count and recency drive map rankings | Client, ongoing |

---

## 6. Technical foundation

| Area | Status | Next |
| --- | --- | --- |
| Pre-rendered HTML | ✅ Homepage | Every new page must be pre-rendered too: move to multi-route static generation (e.g. `vite-react-ssg`) when page 2 is added |
| Schema | ✅ HomeAndConstructionBusiness + FAQPage | Add `Service` on service pages, `BreadcrumbList` on inner pages, `ImageObject` on project pages; add opening hours, geo coordinates and `sameAs` links once confirmed |
| Sitemap / robots / 404 / canonical | ✅ | Generate the sitemap from the list of routes so it never drifts |
| **Analytics** | ❌ none | Cloudflare Web Analytics (free, no cookie banner) or GA4, plus click events on `tel:`, `wa.me` and form submits |
| www → apex redirect | ❌ (www returns 200) | Cloudflare redirect rule (client) |
| Core Web Vitals | Good (LCP ≈ 2.4 s on a throttled phone, CLS 0) | Keep LCP < 2.5 s, INP < 200 ms, CLS < 0.1 on every new page |
| AI search (ChatGPT, Perplexity, Gemini) | ✅ readable now | Short, quotable answers on cost and FAQ; consistent name, address and phone; get onto "best interior designers in Chennai" lists |

---

## 7. KPI targets

These are targets, not forecasts. They assume the client supplies photos and prices on time and the Business Profile is claimed.

| Metric | Baseline (Dec 2026) | 3 months | 6 months | 12 months |
| --- | --- | --- | --- | --- |
| Indexed pages | 0 | 10–12 | 18–20 | 25+ |
| Enquiries from search per month (calls + WhatsApp + form) | not measured | measured baseline | 2× baseline | 4× baseline |
| Map top-3 for "interior designers Kundrathur" | unknown | top 10 | top 3 | top 3 for 4+ nearby areas |
| Searches ranking on page 1 | 0 | 5 (Kundrathur + brand) | 15 | 40 |
| Google reviews | 71 (4.9★) | 85 | 100 | 130+ |
| Referring domains (backlinks) | ~0 | 10 (directories) | 20 | 35 |
| Core Web Vitals (mobile) | passing in lab tests | passing in real-user data | passing | passing |

"Domain Authority" is a third-party score that Google doesn't use; referring domains and reviews matter more for a local business.

---

## 8. Risks

| Risk | What it would cost | How to avoid it |
| --- | --- | --- |
| Area pages that only swap the area name | Google filters them as doorway pages | Build an area page only with 2+ real projects there and 40%+ unique content (local projects, travel time, building types) |
| AI photos captioned as real projects | Trust and policy problem; customers feel misled | Replace before launching project pages |
| Wrong PIN code | Name/address mismatch with Maps and directories | Confirm the PIN; it's a one-line change in `BUSINESS_ADDRESS` |
| Confusion with other "MN Interiors" | Google mixes the businesses up | Same name, address and phone everywhere; `sameAs` links; Business Profile |
| No tracking | Money gets spent on pages that don't bring jobs | Analytics in Phase 1, before new pages |
| Client inputs late (photos, prices, names) | Phases 2–3 stall | Start now; page templates can be built with placeholders hidden until the content arrives |

---

## 9. What's needed from the client

1. Correct **PIN code** (600089 or 600069)
2. **Google Business Profile** access (the one with the 71 reviews)
3. **Real photos** of 8–12 finished projects, with area and scope for each
4. **Price ranges** you're happy to publish
5. **Team names**, workshop photos and the founding year for the About page (the MD is already named)
6. Approval of the **new homepage title and H1**
7. Cloudflare: **www redirect** + turn on **Web Analytics**
8. **Bing Webmaster Tools** (import from Search Console)
