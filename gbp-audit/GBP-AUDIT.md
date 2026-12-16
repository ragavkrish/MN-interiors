# MN Interiors, Kundrathur: Google Business Profile audit (partial)

**Date:** 2026-12-16
**Scope:** Everything about the profile that can be checked from outside: name, address and phone (NAP) consistency across the web, how the website supports the profile, and local schema.
**Not checked:** The profile itself. Google Maps and google.com can't be reached from this environment, and web search didn't return the listing. So the primary category, hours, photos, review count and replies, posts, Q&A, services and verification status are all **unverified**. To finish the audit, send the profile's share link (Maps → Share) or screenshots of the Business Profile dashboard.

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
