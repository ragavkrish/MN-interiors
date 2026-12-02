# Fix kit: www.mninteriors.org (2026-12-02)

| # | File | Goes to | Ready? |
|---|---|---|---|
| 01 | 01-organization-schema.jsonld | `index.html` `<head>`, inside `<script type="application/ld+json">` | Yes (add `sameAs`/hours once confirmed) |
| 02 | 02-faqpage-schema.jsonld | `index.html` `<head>`, inside `<script type="application/ld+json">` | Yes (built from the live FAQ text) |
| 03 | 03-robots.txt | `public/robots.txt` | Yes |
| 03b | 03b-sitemap.xml | `public/sitemap.xml` | Yes (grow it per new page) |
| 03c | 03c-head-tags.html | `index.html` `<head>` | No: needs `public/og-image.jpg` |
| 04 | 04-titles-and-descriptions.csv | per page `<title>` / description | Yes for `/`; others with their pages |
| 05 | 05-copy-and-offsite.md | content.ts, GBP, directories | Footer fix ready; GBP needs owner login |

## Also needed (hosting, not a file here)
- `public/404.html` so unknown URLs return a real 404 instead of the homepage.
  The site is served by Cloudflare (`server: cloudflare`); on Cloudflare Pages and Workers static assets,
  a top-level 404.html turns off the single-page fallback.
  **Do this only together with prerendering** (ACTION-PLAN Strategic #1), otherwise
  new routes like /modular-kitchens would 404.
- Cloudflare Redirect Rule: `mninteriors.org/*` → `https://www.mninteriors.org/$1` (301).

## Verify
```
curl -sI https://www.mninteriors.org/robots.txt | grep -i content-type   # text/plain
curl -sI https://www.mninteriors.org/sitemap.xml | grep -i content-type  # application/xml
curl -s -o /dev/null -w "%{http_code}\n" https://www.mninteriors.org/no-such-page  # 404
curl -s -o /dev/null -w "%{http_code} %{redirect_url}\n" https://mninteriors.org/   # 301 -> www
```
Then paste the homepage into https://search.google.com/test/rich-results and
https://validator.schema.org.

## TO CONFIRM (not in any live file until the client confirms)
- Google Business Profile URL (for `sameAs` in 01).
- Opening time (site says only "closes 9:00 PM", daily).
- Exact map coordinates (latitude/longitude).
- Whether the showcase and "Homes we have finished" photos are real MN Interiors projects.
  If any are AI-generated or stock, replace them with real photos before building /projects.
- Real 1200x630 photo for `og-image.jpg`.
- Founding year (site says "20+ years"; old metadata.json says 2004).
