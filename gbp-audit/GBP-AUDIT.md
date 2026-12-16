# MN Interiors, Kundrathur: Google Business Profile audit (partial)

**Date:** 2026-12-16
**Scope:** Everything about the profile that can be checked from outside: name, address and phone (NAP) consistency across the web, how the website supports the profile, and local schema.
**Update:** The owner sent screenshots of the About, Hours and More tabs; see "Profile settings" below.
**Originally not checked:** The profile itself. Google Maps and google.com can't be reached from this environment, and web search didn't return the listing. So the primary category, hours, photos, review count and replies, posts, Q&A, services and verification status are all **unverified**. To finish the audit, send the profile's share link (Maps → Share) or screenshots of the Business Profile dashboard.

## Profile settings (from the owner's screenshots, 2026-12-16)

| Field | On the profile | Verdict |
|---|---|---|
| Business name | MN INTERIORS | OK. No keywords stuffed in. Optional: write it "MN Interiors" to match the site and logo. |
| Primary category | Interior designer | Correct |
| Secondary categories | None visible | **Add** 2–4: Kitchen remodeler, Cabinet maker, Furniture maker or Carpenter, False ceiling contractor (only those you really do) |
| Description | **Empty** | **Add** (High). Up to 750 characters: what you make, the workshop, the areas you cover. Draft below. |
| Opening date | 6 May 2011, *set by Google* | **Conflicts with the site.** The site says "20+ years" everywhere, and a Justdial snippet in the results says "year 2002, M N Interiors in Sikkarayapuram". 2011 gives 15 years. Set the true date on the profile, or change "20+ years" on the site. **To confirm:** which year is right. |
| Phone | 098403 84824 | Matches the site |
| Service area | **Empty** | **Add** (High): Kundrathur, Porur, Pallavaram, Tambaram, Poonamallee, Sriperumbudur, Chennai (only areas you really serve; up to 20) |
| Hours | Mon–Sat 09:00–21:00, **Sun 09:00–13:00** | **Conflicts with the site**, which says "Open daily · Closes 9:00 PM". Fix the site (`CONTACT_INFO.hours`) to show the Sunday half day. |
| Special hours | Empty | Add holiday closures before Pongal, Deepavali etc., so Google doesn't show you as "open" by mistake. |
| From the business, Accessibility, Amenities, Parking, Crowd | Empty | Fill in what's true (e.g. parking on site, wheelchair-accessible entrance). Small boost to completeness. |
| Service options | On-site services; offers online estimates | Good |
| Q&A | The icon has a red dot | Probably an unanswered question. **Answer it** and add 3–5 of the site's FAQs as Q&A. |

**Still not seen:** the Location tab (exact address string and pin), the Contact tab (website link), reviews, photos, products and updates.

### A second listing: Justdial, Sikkarayapuram
The search results behind the panel show a Justdial listing for "M N Interiors in Sikkarayapuram", established 2002. Sikkarayapuram is a different locality from Kundrathur/Kavanur. If that listing is yours, claim it on Justdial and correct the address, name spelling ("MN Interiors", not "M N Interiors") and phone to match the profile. Directories that disagree on the locality weaken the profile.

### Description to paste (681 characters, limit 750)
> MN Interiors is an interior designer with its own workshop in Kundrathur, Chennai, making modular kitchens, wardrobes, pooja units and TV units for homes, shops and offices. We also build dining and crockery units, false ceilings and complete shop and office interiors. Everything is made to measure in our workshop and fitted by our own carpenters, so one team takes your project from design to handover. We start with a site visit and a detailed quote, and back our woodwork with a 10-year warranty. We work across Kundrathur, Porur, Pallavaram, Tambaram, Poonamallee, Sriperumbudur and the rest of Chennai. Visit our workshop on Sriperumbudur Main Road to see work in progress.

The first sentence holds what people search for (interior designer, Kundrathur, Chennai, kitchens, wardrobes, pooja units), because Google often shows only the opening of a description before "More". The description has little or no direct effect on ranking; it's there to convert people who already found you. It has no phone number, links, prices or offers, which Google's rules don't allow. The years of experience are left out until the opening date is settled.

## Verdict

The website and the old citations around the profile disagree on the address, and the live site gives Google almost no location signal in its HTML. Fix those before tuning the profile itself, because Google checks a profile against the website it links to and against citations elsewhere.

## Findings

### 1. [High] The pincode and street line differ across sources
| Source | Address as shown |
|---|---|
| mninteriors.org (live site, `src/data/content.ts`) | No. 16, Ganapathy Nagar 1st Street, Sriperumbudur Main Road, Kundrathur, Kavanur, Tamil Nadu **600089** |
| mninterior.in (stale search index; domain doesn't resolve) | 16, **Sriperumdur** Main Road, near Maadha Engg. College, Ganapathy Nagar, Kavanur, Kundrathur, Chennai **600069** |
| Zoompo directory (per search snippet) | Same Kundrathur address as the mninterior.in snippet |

The two sources differ on the pincode (600089 vs 600069) and the street line, and the old one misspells Sriperumbudur. Kundrathur is usually given as 600069. **To confirm:** check which pincode India Post uses for No. 16, Ganapathy Nagar 1st Street. Then use that exact address string in the Google profile, on the website and in every directory.

### 2. [High] The live site's HTML has no name, address or phone
The raw HTML of `https://mninteriors.org/` (35 KB) contains no address, no phone number and not even the word "Kundrathur". All of it is added later by JavaScript. Google renders JavaScript eventually, but other crawlers, AI assistants, link previews and the first indexing pass see a page with no location. A website with clear location signals is one of the strongest supports a profile has.
**Fix:** Pre-render the contact block at build time, or at least put the address and phone in static HTML in `index.html`.

### 3. [High] No LocalBusiness schema
The live site has no JSON-LD at all. Add `HomeAndConstructionBusiness` JSON-LD in `index.html` with the confirmed address, geo coordinates, telephone, opening hours, url and image. Add `sameAs` and `hasMap` only after you have the real profile link. **Don't** add `aggregateRating`: Google ignores review stars that a business puts in schema on its own site, and they can count as a policy violation.

### 4. [Medium] The site links to a Maps search, not to the profile
`mapsHref` points to a Google Maps *search* for the business name. If another listing matches the search better, visitors land on the wrong place. Replace it with the profile's own share link, and add a "Read our Google reviews" link.

### 5. [Medium] The site claims a 4.9 rating that I couldn't check
The marquee shows "4.9 ★ Google rated" (`CONTACT_INFO.googleRating` in `src/data/content.ts`), and the November audit noted 4.9 from 71 reviews. I couldn't see the profile, so I couldn't confirm either number. Keep the site's number in step with the profile, or show the rating without a count so it doesn't go stale.

### 6. [Medium] Several other "MN Interiors" businesses share the name
Search returns MN Interiors in Indore (on Houzz), Ahmedabad, Mysore and Bengaluru, plus mn-interiors.in, mninteriors.co.in and a Facebook page at /mn.designworld. Google has to tell these apart from the Kundrathur business. It does that best when the name, address, phone and website match everywhere. Don't add keywords to the profile's business name (for example "MN Interiors Kundrathur Interior Designers"): that breaks Google's guidelines and can get the profile suspended.

### 7. [Low] Few directory listings
Search found only Zoompo and an old Snapchat place for the Kundrathur business. It found no Justdial, Sulekha, IndiaMART or Houzz listings. Add listings on the main Indian directories with the exact address string from finding 1.

## What to check on the profile (once it's visible)
- Primary category: **Interior designer**. Secondary: Kitchen remodeler, Cabinet maker, Furniture maker or Carpenter, whichever fit.
- Address is the confirmed one from finding 1, and the pin sits on the workshop.
- Phone +91 98403 84824 and website https://mninteriors.org/. If the profile still links to mninterior.in, which doesn't resolve, that's a broken website link: fix it right away.
- Hours match the site ("Open daily · closes 9:00 PM").
- Services listed with descriptions: modular kitchens, wardrobes, pooja units, TV units, false ceilings, dining and crockery units, commercial interiors.
- Photos: real finished projects and the workshop, added regularly. Don't use AI renders.
- Reviews: replies to every review, and a steady flow of new ones (send the review link after handover).
- Updates or posts at least monthly. Q&A seeded with the FAQs from the site.

## Sources
- [mninterior.in (search result)](https://mninterior.in/)
- [Zoompo directory](https://www.zoompo.com/interior-designers-in-krishnagiri-tamil-nadu/)
- [Houzz: MN Interiors, Indore](https://www.houzz.in/professionals/interior-designers-and-decorators/mn-interiors-pfvwin-pf~883688145)
- [Facebook: MN interiors](https://www.facebook.com/mn.designworld/)
- [Snapchat place: MN Interiors](https://www.snapchat.com/place/mn-interiors/c3074c56-f622-11eb-842e-4b95a32e2b63)
