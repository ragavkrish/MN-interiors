# MN Interiors: AI Search (GEO) Audit

**Site:** https://www.mninteriors.org/ · **Date:** 2026-12-02 · **Recheck:** 2027-01-01
**Status:** recommendations only. Nothing on the site has been changed.

> Google's own guidance: optimising for AI search *is* SEO. AI Overviews and AI Mode use Google's normal index; ChatGPT, Claude and Perplexity search use their own crawlers. So every change below also helps normal Google rankings. None of it is a separate trick.

## 1. GEO readiness score: 34 / 100

This is a checklist score for prioritising work, not a prediction of how often AI tools will cite the site.

| Area | Weight | Score | Why |
|---|---|---|---|
| Technical accessibility | 20% | 10 | Without JavaScript every crawler gets **11 words** (the page title). Nothing is blocked; there is just nothing to read |
| Citability (quotable passages) | 25% | 35 | The FAQ answers and MD message are quotable; the rest is short labels, marketing lines and image-prompt-style descriptions |
| Structure | 20% | 55 | Clean H1→H2→H3 and question-style FAQ; but one page covers six services, and there are no tables or lists of facts |
| Authority and brand signals | 20% | 30 | Strong claims (20+ years, 1556+ homes, 4.9★/71) but the MD is unnamed, nothing is dated, and the brand isn't found off-site |
| Multi-modal | 15% | 40 | Good photos, but they look generated, and there is no video or real project walkthrough |

**Per platform** (qualitative; no paid assistant-tracking tool was used, so none of this is measured):

| Platform | Reads the content? | Readiness |
|---|---|---|
| Google AI Overviews / AI Mode | Only after rendering JavaScript (Googlebot does this, with delay) | Low. The site isn't found for brand searches yet |
| ChatGPT Search (`OAI-SearchBot`) | No. Raw HTML only | Very low |
| Claude search (`Claude-SearchBot`) | No. Raw HTML only | Very low |
| Perplexity (`PerplexityBot`) | No. Raw HTML only | Very low |
| Bing / Copilot | Partly (Bingbot renders some JavaScript) | Low |

## 2. Search and entity grounding check (WebSearch proxy)

*A point-in-time snapshot from web searches on 2026-12-02. AI answers vary by person, place and time. This was not a live test inside ChatGPT, Claude or Perplexity.*

| # | Query | Type | MN Interiors appeared? | Domain cited? | What showed instead | Factual errors |
|---|---|---|---|---|---|---|
| 1 | MN Interiors Kundrathur interior designers | Brand | No | No | Quikr/IndiaMART directories; Houzz "MN Interior Design Studio" (Indore) | An unrelated Indore firm surfaces for the brand name |
| 2 | mninteriors.org | Brand | No | No | Unrelated US firms (M.N'Teriors, Arkansas; ML Interiors Group) | Name confusion with US firms |
| 3 | modular kitchen Kundrathur Porur interior designers | Category | No | No | Lamek Interiors, HomeLane Porur page, IndiaMART | — |
| 4 | pooja room interior designers Chennai | Category | No | No | Tint Tone & Shade guide, IndiaMART (Wood Max, VK, J7), Asian Paints | — |
| 5 | 2BHK interior cost Chennai | Use case | No | No | Livspace, NoBroker, DesignCafe, LiveHomes | — |
| 6 | interior designers near Kundrathur with own workshop and 10 year warranty | Use case | No | No | **Lamek Interiors** ("20+ years, own factory, 10-year warranty"), HomeLane, Iconic Home Interior (Paruthippattu) | **A competitor owns MN's exact selling point** |

**What this means:** query 6 is the important one. Someone asking an AI tool for exactly what MN Interiors offers is shown a competitor making the same promise. MN's claims are as strong, but no AI system can read or check them yet.

## 3. AI crawler access

Tested by fetching the homepage with each crawler's user-agent (results in `raw/ai-crawler-access.txt`). There is no robots.txt: `/robots.txt` returns the homepage HTML, so no rules apply and everything is allowed.

**Search and citation crawlers** (these decide whether the site can appear in AI answers):

| Crawler | Governs | HTTP | Words it can read |
|---|---|---|---|
| Googlebot | Google Search, AI Overviews, AI Mode | 200 | 11 (full text only after JS rendering) |
| Bingbot | Bing, Copilot | 200 | 11 |
| OAI-SearchBot | ChatGPT Search citations | 200 | 11 |
| Claude-SearchBot | Claude search citations | 200 | 11 |
| PerplexityBot | Perplexity answers | 200 | 11 |
| Applebot | Siri, Spotlight, Safari suggestions | 200 | 11 |

**User-triggered fetchers** (a person asks an assistant to open the page):

| Crawler | Governs | HTTP | Words |
|---|---|---|---|
| ChatGPT-User | ChatGPT opening the link for a user | 200 | 11 |
| Claude-User | Claude opening the link for a user | 200 | 11 |

**Training-only crawlers** (a licensing choice; no effect on search visibility):

| Crawler | Governs | HTTP |
|---|---|---|
| GPTBot | OpenAI model training | 200 |
| ClaudeBot | Anthropic model training | 200 |
| CCBot | Common Crawl datasets | 200 |
| Bytespider | ByteDance training | 200 |
| Google-Extended, Applebot-Extended | Gemini / Apple Intelligence training opt-outs (robots.txt tokens only) | no rules set |

*Limitation:* this test changes only the user-agent string. Cloudflare can also treat verified bots differently by IP address. Check **Cloudflare dashboard → Security → Bots → "Block AI bots"** and **AI Crawl Control** to confirm search crawlers aren't blocked there.

## 4. llms.txt status

**Missing** (the path returns the homepage HTML). Google states llms.txt neither helps nor hurts Search, and no major AI provider has confirmed using it. It's optional and low priority. If added after the pages exist, keep it a plain factual map (template in §11), never instructions aimed at AI.

## 5. Off-site entity consistency

| Surface | Status | Issue |
|---|---|---|
| Website footer | **Contradicts** | Shows `mninterior.in` (doesn't resolve) instead of `mninteriors.org` |
| `metadata.json` in the repo (not served) | Stale | "Kalaigar Interiors, since 2004, 22 years, 15-year guarantee" vs the site's "MN Interiors, 20+ years, 10-year warranty" |
| Google Business Profile | **To confirm** | Not reachable from here. The site claims 4.9★ / 71 reviews. Check the website link, the exact name/address/phone, categories, services and photos |
| Name variants | Mixed | "MN Interiors", "M.N Interiors", "M.N. Interiors" (in customer reviews), "MN INTERIORS" (Maps link). Pick **MN Interiors** everywhere you control |
| Justdial, Sulekha, IndiaMART, Houzz India | Not found | No listing found under the brand; Kundrathur directory pages show other firms |
| Instagram, Facebook, YouTube | Not found | No profile surfaced |
| Wikipedia / Wikidata | Not applicable | A local firm isn't expected there; don't attempt it |

**Brand mentions matter more than backlinks for AI answers.** Ahrefs' 2025 study of 75,000 brands found mentions, especially on YouTube, correlated much more strongly with AI visibility than links did. That's a correlation, not proof that adding mentions causes citations. For MN Interiors the realistic sources are the Google profile, directories, a YouTube channel of real project walkthroughs, and genuine customer mentions. Never pay for or fake mentions.

## 6. Passage-level citability

Passages an AI answer could quote today, all present only after JavaScript runs:

| Passage | Words | Quotable? | Note |
|---|---|---|---|
| FAQ: "Where is MN Interiors located…" | ~45 | **Yes** | Exact address and hours; the single best fact block on the site |
| FAQ: 10-year warranty answer | ~50 | **Yes** | Specific scope (workmanship and core woodwork, normal use) |
| FAQ: free site visit | ~35 | Yes | |
| MD message ("For over 20 years… 10-year warranty when we finish.") | ~60 | Yes | Unattributed: "Managing Director" with no name |
| Hero line "Over 20 years of designing…" | 33 | Weak | Run-on sentence with no punctuation; no city |
| Showcase descriptions ("sculptural veined quartz island…") | 25–35 | **No** | Read like image prompts, not a real job record (no place, size, materials list or timeline) |
| Stats band ("20+", "1556+", "4.9★") | labels | Weak | Facts without context (since when? counted how?) |

Missing entirely: any passage that answers the questions buyers actually put to AI tools: cost ranges, timelines, materials for Chennai's humidity, the step-by-step process, payment terms, and which areas are covered.

## 7. Server-side rendering check

- Raw HTML: 35 KB, `<div id="root"></div>`; **11 visible words** (essentially the page title).
- Rendered HTML: about 1,150 words. **99% of the content depends on JavaScript.**
- The page's main JavaScript is 198 KB; content appears roughly 1 second after load on a fast phone.
- The fix: pre-render every route at build time (`vite-react-ssg` or React Router v7 `prerender`, as in `FULL-AUDIT-REPORT.md` §2). Static hosting on Cloudflare stays as it is.

## 8. Top 5 highest-impact changes

| # | Change | Why it matters for AI search | Effort |
|---|---|---|---|
| 1 | **Pre-render the site** so the HTML holds the full text | Turns 11 readable words into ~1,150 for ChatGPT, Claude, Perplexity and Bing; nothing else on this list works without it | Medium |
| 2 | **Fix entity facts everywhere**: footer domain; one name ("MN Interiors"); Google profile website link and exact name/address/phone; delete the stale metadata.json | AI tools merge facts across sources; today the brand name collides with Indore and US firms | Low |
| 3 | **Add HomeAndConstructionBusiness + FAQPage JSON-LD** (ready in `fixes/01`, `02`) | Gives machines the address, phone, services and FAQ as structured facts | Low |
| 4 | **Name the MD and date the claims**: MD's name and photo (Person schema), "Founded in ____", "Updated December 2026" on the stats | Anonymous claims are weak evidence; named, dated ones get trusted and quoted | Low (needs client facts) |
| 5 | **Write the answers buyers ask AI**: cost ranges, timelines, materials, process. Start as 4–6 new FAQ answers, then the service pages and cost guides from the page plan | Gives AI tools a quotable passage from MN Interiors for the questions where competitors are cited today | Medium |

**Then:** real project case studies with real photos and a short YouTube walkthrough each (the strongest brand-mention signal), plus directory listings with the same details.

## 9. Schema recommendations

| Schema | Where | Status | Notes |
|---|---|---|---|
| `HomeAndConstructionBusiness` | Homepage | Ready (`fixes/01`) | Add `sameAs` (Google profile, Justdial, Instagram, YouTube) once they exist and are confirmed |
| `FAQPage` | Homepage, later per service page | Ready (`fixes/02`) | No Google rich result for most sites now, but a clean machine-readable Q&A for AI tools |
| `Person` (MD) | Homepage MD section, `/about` | **Blocked**: MD name not on the site | `name`, `jobTitle: Managing Director`, `worksFor` → business `@id`, `image` |
| `WebSite` | Homepage | Recommend | `name: MN Interiors`, `url`, plus `alternateName` for "M.N Interiors" to settle the name variants |
| `Service` | Each service page | With the pages | `serviceType`, `areaServed`, `provider` → business `@id` |
| `BreadcrumbList` | Inner pages | With the pages | |
| `ImageObject` / project `CreativeWork` | `/projects/*` | With real photos | Caption with place and year |
| `aggregateRating` / `Review` | — | **Don't** | Google doesn't allow a business to mark up its own reviews; the Google profile shows them already |

## 10. Content reformatting suggestions (specific passages)

These keep the homepage's layout and flow; only the words change.

**a. Hero paragraph** (run-on, no city)
> Now: "Over 20 years of designing and building custom homes and commercial spaces from our own workshop in Tamil Nadu with neat finishing clear pricing and woodwork built to last"

> Suggested: "For over 20 years we have designed and built homes and commercial spaces from our own workshop in Kundrathur, Chennai. Neat finishing, clear pricing, and woodwork built to last."

**b. One self-contained "who we are" block** (about 60–90 words, in the services intro or under the stats band)
> "MN Interiors is an interior design and woodwork company in Kundrathur, Chennai. Since ____, our own carpenters have built modular kitchens, wardrobes, pooja rooms, TV units and complete 2BHK, 3BHK and villa interiors, plus commercial spaces, across Tamil Nadu. Every major piece is made and checked in our workshop before fitting. Site visits and estimates are free, and our work carries a 10-year warranty."
> *(Fill in the founding year. "Since 2004" appears only in the stale metadata.json, so confirm it first.)*

**c. Stats band.** Give each number its basis: "1556+ homes completed since ____", "4.9★ from 71 Google reviews (December 2026)". Then the figures can be checked and quoted.

**d. Showcase and "Homes we have finished" descriptions.** Replace render-style prose with a factual job record:
> "3BHK apartment, Porur · Kitchen, two wardrobes, TV unit, pooja unit · BWP plywood with matte laminate · Fitted in __ days · 2026"

**e. New FAQ answers** (needs the client's real numbers; don't publish guesses):
- "How much does a modular kitchen cost with MN Interiors?" (a range, and what changes it)
- "How long does a 2BHK / 3BHK interior take?"
- "Which plywood and laminates do you use for Chennai's humidity?"
- "What happens after the free site visit?" (steps 1–5)
- "Which areas do you cover?" (name the localities: Kundrathur, Porur, Tambaram, Sriperumbudur, …)

**f. MD signature.** Use the MD's real name instead of "Managing Director", with "Managing Director, MN Interiors" as the line underneath.

## 11. llms.txt template (optional, after pre-rendering and the new pages)

```
# MN Interiors
> Interior design and in-house woodwork company in Kundrathur, Chennai, Tamil Nadu. Residential and commercial interiors with a 10-year warranty.

## Pages
- [Home](https://www.mninteriors.org/): overview, projects, reviews, FAQ
- [Modular kitchens](https://www.mninteriors.org/modular-kitchens)
- [Wardrobes](https://www.mninteriors.org/wardrobes)
- [Pooja rooms](https://www.mninteriors.org/pooja-rooms)
- [TV units](https://www.mninteriors.org/tv-units)
- [Full home interiors](https://www.mninteriors.org/full-home-interiors)
- [Commercial interiors](https://www.mninteriors.org/commercial-interiors)
- [Contact](https://www.mninteriors.org/contact)

## Key facts
- Address: No. 16, Ganapathy Nagar 1st Street, Sriperumbudur Main Road, Kavanur, Kundrathur, Tamil Nadu 600089
- Phone / WhatsApp: +91 98403 84824
- Free site visit and estimate; 10-year warranty on workmanship and core woodwork
```

## 12. Facts needed from the client before any of this goes live

- MD's full name and a photo they're happy to publish
- Founding year, and how "1556+ homes" is counted
- Google Business Profile link, and its current rating and review count
- Whether the project photos are real MN Interiors jobs (if not, real photos before any case studies)
- Real price ranges and timelines for the new FAQ answers
- The list of localities they actually cover

## 13. 30-day recheck (2027-01-01)

Re-run the six queries in §2 and log appeared / cited / errors. Re-fetch the homepage with `OAI-SearchBot`, `Claude-SearchBot` and `PerplexityBot` user-agents: the target is 1,000+ readable words without JavaScript. Validate the JSON-LD in the Rich Results Test. Check Search Console: `/` indexed, and brand queries showing impressions.

---
Sources for the search results: Lamek Interiors (lamekinteriors.pages.dev), HomeLane (homelane.com), Livspace (livspace.com), NoBroker (nobroker.in), DesignCafe (designcafe.com), IndiaMART (indiamart.com), Tint Tone & Shade (tinttoneandshade.com), Quikr (quikr.com), Houzz (houzz.in, houzz.com). Raw evidence: `raw/ai-crawler-access.txt`, `raw/section-text.json`, `raw/rendered.json`.
