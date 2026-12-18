import { BUSINESS_ADDRESS, CONTACT_INFO, FAQS } from '../data/content';

/**
 * Schema.org structured data, built from content.ts so it always matches what
 * the pages show. src/routes.ts picks which objects each page gets, and
 * scripts/prerender.mjs writes them into that page's HTML as JSON-LD.
 *
 * Left out on purpose until they are confirmed:
 * - openingHoursSpecification: the opening time isn't known (only "closes 9 PM")
 * - geo: no verified coordinates for the workshop
 * - sameAs: add the Google Business Profile, Instagram, Facebook, Justdial
 *   URLs here once they exist and match this name and address
 * - aggregateRating: Google doesn't show self-published review stars for
 *   local businesses, and it can count against the page
 */
const url = CONTACT_INFO.siteUrl;

/** The business itself. Every page carries it, under one stable @id. */
export function buildBusiness() {
  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': `${url}#business`,
    name: CONTACT_INFO.companyName,
    url,
    telephone: '+919840384824',
    image: `${url}og-image.jpg`,
    logo: `${url}apple-touch-icon.png`,
    description:
      'Interior design and carpentry workshop in Kundrathur, Chennai: modular kitchens, wardrobes, pooja units, TV units, full home and commercial interiors, backed by a 10-year warranty.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS_ADDRESS.street,
      addressLocality: `${BUSINESS_ADDRESS.locality}, Chennai`,
      addressRegion: BUSINESS_ADDRESS.region,
      postalCode: BUSINESS_ADDRESS.postalCode,
      addressCountry: BUSINESS_ADDRESS.country,
    },
    hasMap: CONTACT_INFO.mapsHref,
    areaServed: [
      { '@type': 'City', name: 'Chennai' },
      { '@type': 'State', name: 'Tamil Nadu' },
    ],
    knowsAbout: [
      'Modular kitchens',
      'Wardrobes',
      'Pooja units',
      'TV units',
      'Full home interiors',
      'Commercial interiors',
    ],
  };
}

/** The homepage FAQ. Only on pages that show these questions. */
export function buildFaqPage() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

/** Breadcrumb trail for inner pages, e.g. Home › Contact. */
export function buildBreadcrumbs(items: { name: string; path: string }[]) {
  const base = url.replace(/\/$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.path === '/' ? url : `${base}${item.path}`,
    })),
  };
}
