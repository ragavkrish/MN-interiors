# 05 — Copy and off-site fixes

## 1. Footer shows the wrong domain (live now)
`src/data/content.ts` line ~302: `website: 'mninterior.in'` is printed in the footer.
mninterior.in does not resolve; the live site is www.mninteriors.org.

```ts
website: 'mninteriors.org',
```

## 2. Hero support line: name the place people search for
The H1 can stay. Add the city to the paragraph under it, so the page answers
"interior designers in Chennai / Kundrathur" without changing the layout:

> Over 20 years of designing and building custom homes and commercial spaces from our own
> workshop in **Kundrathur, Chennai**, with neat finishing, clear pricing and woodwork built to last.

## 3. Google Business Profile (Off-Site Accounts)
- Website field: `https://www.mninteriors.org/` (check it is not mninterior.in or blank).
- Name, address and phone must match the site exactly:
  MN Interiors · No. 16, Ganapathy Nagar 1st Street, Sriperumbudur Main Road, Kavanur,
  Kundrathur, Tamil Nadu 600089 · +91 98403 84824
- Add real project photos (the same ones planned for /projects).
- Use the service list: Modular kitchens, Wardrobes, Pooja rooms, TV units,
  Full home interiors, Commercial interiors (one per new service page; link each to its page).

## 4. Directories worth claiming (same NAP, link to www.mninteriors.org)
Justdial, Sulekha, IndiaMART, Houzz India, Facebook/Instagram business pages.
Do one per week; consistency matters more than volume.

## 5. Stale file (not served, housekeeping)
`metadata.json` still says "Kalaigar Interiors … since 2004 … 22 years … 15-year guarantee".
It is not published on the live site, but delete or correct it so it can't leak into a future build.
