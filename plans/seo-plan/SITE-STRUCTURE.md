# Site structure: mninteriors.org

Written 2026-12-18. This replaces the page list in `plans/seo-audit/STRUCTURE.md`; the sitemap rules in that file still apply.

## URL map (about 20 pages at full build)

```
/                                     Home: interior designers in Kundrathur, Chennai
├── /services/                        Services hub (short; links to each service)
│   ├── modular-kitchens              ★ Phase 2
│   ├── wardrobes                     ★ Phase 2
│   ├── full-home-interiors           ★ Phase 2
│   ├── pooja-units                   ★ Phase 2
│   ├── tv-units-living               Phase 3
│   └── shop-interiors                Phase 3 (commercial)
├── /projects/                        Gallery of real projects (filter by room and area)
│   └── <area>-<room>-<short-name>    One page per real project, e.g. /projects/porur-3bhk-full-home
├── /interior-cost-chennai            Cost guide (kitchen per sq ft, 2BHK/3BHK ranges, what changes price)
├── /about                            MD SM. Samy, team, workshop, machines, year founded
├── /contact                          Name, address, phone, map, hours, WhatsApp, directions to the workshop
├── /areas/                           Phase 3, only with 2+ real projects per area
│   ├── kundrathur                    First (home area)
│   ├── porur · pallavaram · tambaram
│   └── pammal · mangadu · iyyappanthangal · anakaputhur
└── /guides/                          Phase 3–4 (materials, planning)
    └── <topic>
```

Not planned: a separate `/reviews` page (reviews stay on the homepage and the Business Profile), `/blog` before the service pages exist, service-in-area combination pages such as `/areas/porur/modular-kitchens` (too thin at this size; add only if Search Console shows demand).

## What each page needs

| Page | Main search target | Title (≤ 60 chars) | Min words | Schema | Must include |
| --- | --- | --- | --- | --- | --- |
| `/` | interior designers Kundrathur / Chennai | Interior Designers in Kundrathur, Chennai \| MN Interiors | (current) | HomeAndConstructionBusiness, FAQPage ✅ | Links to every service, project and the cost guide |
| `/services/modular-kitchens` | modular kitchen Chennai / Kundrathur | Modular Kitchens in Chennai, Built in Our Workshop | 800 | Service, BreadcrumbList, FAQPage | Layouts (L, U, parallel), materials (BWP ply, laminate, acrylic), price range, process, 3+ real kitchen projects, FAQs |
| `/services/wardrobes` | wardrobe manufacturers Chennai, sliding wardrobe | Wardrobes in Chennai: Sliding, Hinged & Loft | 800 | same | Types, sizes, finishes, price range, projects |
| `/services/full-home-interiors` | 2BHK / 3BHK interior Chennai | 2BHK & 3BHK Full Home Interiors in Chennai | 800 | same | Package scope, timeline, price ranges per home size, projects |
| `/services/pooja-units` | pooja unit design Chennai, pooja room | Pooja Units & Mandapams Made in Chennai | 800 | same | Designs, wood choices, Vastu notes (if offered), projects |
| `/services/tv-units-living` | TV unit design Chennai | TV Units & Living Room Storage in Chennai | 800 | same | |
| `/services/shop-interiors` | shop interiors Chennai | Shop & Commercial Interiors in Chennai | 800 | same | Counters, displays, lighting, R&D Enterprises project |
| `/projects/<slug>` | room + area, image search | e.g. 3BHK Full Home Interiors in Porur \| MN Interiors | 300 + photos | CreativeWork + ImageObject, BreadcrumbList | 6–12 real photos, scope, materials, timeline, area, the client's review if any; links to its service and area |
| `/interior-cost-chennai` | modular kitchen cost per sq ft Chennai, 2BHK interior cost | Interior Design Cost in Chennai (2027 Price Guide) | 1,200 | Article, FAQPage, BreadcrumbList | Ranges per item and finish, what changes price, worked examples, "get an exact quote" CTA |
| `/about` | MN Interiors Kundrathur (brand) | About MN Interiors: Kundrathur Workshop Since [year] | 500 | AboutPage + Organization | Named people, workshop photos, story, warranty |
| `/contact` | MN Interiors address / phone | Contact MN Interiors, Kundrathur, Chennai | 200 | ContactPage + LocalBusiness | Name/address/phone exactly as on the Business Profile, map, hours, WhatsApp |
| `/areas/<area>` | interior designers <area> | Interior Designers in <Area>, Chennai \| MN Interiors | 500, 40%+ unique | LocalBusiness (areaServed), BreadcrumbList | Real projects in that area, travel time from the workshop, local building types, area-specific FAQs |

Every page ends with the same conversion block: **Call · WhatsApp · Book a free site visit**, with click tracking on each.

## Internal linking

```
Home ──► each service ──► its projects ──► the project's area page
  │            ▲                 │                   │
  │            └─────────────────┘                   │
  ├──► cost guide ◄── every service page links its price section here
  └──► contact / about
```

- Each **service** page lists its projects and links to the cost guide section for that service.
- Each **project** links back to its service and its area.
- Each **area** page lists the projects done there and the services most requested there.
- Header navigation: Services · Projects · Cost guide · About · Contact. Footer: every service + every area page that exists.
- Link text names the page ("modular kitchens in Chennai"), never "click here".

## Build notes

- Moving from 1 to many pages needs **multi-route pre-rendering** (e.g. `vite-react-ssg`) so every URL ships real HTML, like the homepage does now.
- Generate `sitemap.xml` from the route list at build time. `<lastmod>` = the date the content last changed.
- Each page gets its own title, description, canonical, `og:image` and JSON-LD, built from the same data the page renders.
- Project data model: reuse the structure from the scrapped `showcase-test` branch (multiple photos, scope, area, facts).
