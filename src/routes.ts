import { buildBreadcrumbs, buildBusiness, buildFaqPage } from './lib/schema';
import { CONTACT_INFO } from './data/content';

/**
 * Every page on the site. This one list drives:
 * - which page component src/App.tsx renders for a URL,
 * - the HTML file scripts/prerender.mjs writes for each page (with its own
 *   <title>, description, canonical and JSON-LD),
 * - the URLs in sitemap.xml.
 * To add a page: add it here and handle its `id` in App.tsx.
 */
export type PageId = 'home' | 'contact';

export interface RouteDef {
  id: PageId;
  /** URL path, without a trailing slash (except the homepage). */
  path: string;
  /** Output file in dist/. Cloudflare Pages serves contact.html at /contact. */
  file: string;
  title: string;
  description: string;
  /** Date the page's content last really changed (sitemap <lastmod>). */
  lastmod: string;
  /** Schema.org objects for this page's JSON-LD. */
  schema: () => object[];
}

const SITE = CONTACT_INFO.siteUrl.replace(/\/$/, '');

export const ROUTES: RouteDef[] = [
  {
    id: 'home',
    path: '/',
    file: 'index.html',
    title: 'MN Interiors — 20 Years of Interior Craftsmanship in Tamil Nadu',
    description:
      'MN Interiors — 20 years of interior craftsmanship in Tamil Nadu. Kitchens, wardrobes, pooja rooms, residential and commercial spaces, backed by a 10-year warranty.',
    lastmod: '2026-12-18',
    schema: () => [buildBusiness(), buildFaqPage()],
  },
  {
    id: 'contact',
    path: '/contact',
    file: 'contact.html',
    title: 'Contact MN Interiors, Kundrathur, Chennai',
    description:
      'Call or WhatsApp MN Interiors on +91 98403 84824, or visit our office and workshop on Sriperumbudur Main Road, Kundrathur, Chennai. Open daily until 9 PM. Free site visit and quote.',
    lastmod: '2026-12-18',
    schema: () => [
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        url: `${SITE}/contact`,
        name: 'Contact MN Interiors',
        about: { '@id': `${SITE}/#business` },
      },
      buildBusiness(),
      buildBreadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Contact', path: '/contact' },
      ]),
    ],
  },
];

export const absoluteUrl = (path: string) => (path === '/' ? `${SITE}/` : `${SITE}${path}`);

/** Finds the page for a browser path: tolerates a trailing slash or ".html". */
export function routeForPath(pathname: string): RouteDef {
  const clean = pathname.replace(/\.html$/, '').replace(/\/index$/, '/').replace(/(.)\/$/, '$1') || '/';
  return ROUTES.find((r) => r.path === clean) ?? ROUTES[0];
}
