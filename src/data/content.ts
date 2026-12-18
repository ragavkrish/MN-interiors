export interface StatItem {
  value: string;
  caption: string;
  accent?: boolean;
  /** When set, the number counts up on scroll instead of showing `value` statically */
  count?: { to: number; decimals?: number; suffix?: string; finalSuffix?: string };
}

export interface RoomScope {
  tag: string;
  title: string;
  body: string;
  spec: string;
  hot?: boolean;
  /** Label drawn inside the floor plan */
  roomLabel: 'Kitchen' | 'Bedroom' | 'Pooja' | 'Living' | 'Bath' | 'Bedroom 2' | 'Dining';
  /** Short name for the mobile tabs */
  shortLabel: string;
  /** Ends the button text "Get a quote for …" */
  ctaNoun: string;
  imageSrc: string;
  imageAlt: string;
  /** Must match an <option> value in BookingModal */
  enquiryScope: string;
}

export interface ProjectBenchmark {
  title: string;
  meta: string;
  summary: string;
  result: string;
  /** Short version of `result` for the round stamp on the moodboard print */
  stamp: string;
  imageSrc: string;
  imageAlt: string;
  enquiryScope: string;
  featured?: boolean;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  source: string;
  featured?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export type ShowcaseCategory =
  | 'All work'
  | 'Kitchens'
  | 'Wardrobes'
  | 'Pooja and TV units'
  | 'Living and commercial';

export interface ShowcaseItem {
  id: string;
  title: string;
  category: Exclude<ShowcaseCategory, 'All work'>;
  summary: string;
  highlights: string[];
  imageSrc: string;
  imageAlt: string;
  enquiryScope: string;
  featured?: boolean;
  /** Original pixel size of the photo, used to place the detail dots */
  imageWidth: number;
  imageHeight: number;
  /** Craft details shown as dots on the photo. x / y are % of the original photo. */
  details: ShowcaseDetail[];
}

export interface ShowcaseDetail {
  x: number;
  y: number;
  title: string;
  text: string;
}

export const SHOWCASE_CATEGORIES: ShowcaseCategory[] = [
  'All work',
  'Kitchens',
  'Wardrobes',
  'Pooja and TV units',
  'Living and commercial',
];

// Tip: To display your own site photos later, simply replace the imageSrc path on any item below.
export const WORK_SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'modular-kitchen',
    title: 'Warm wood and matte modular kitchen',
    category: 'Kitchens',
    summary:
      'Grand modern L-shaped kitchen with a sculptural veined quartz island, warm fluted walnut base drawers, seamless floor-to-ceiling matte loft cabinetry, and crisp concealed under-cabinet lighting.',
    highlights: [
      'Waterproof plywood cabinets suited for humid weather',
      'Full overhead loft storage with smooth soft-close drawers',
      'Veined quartz island and counter with warm under-cabinet strip lighting',
    ],
    imageSrc: '/src/assets/images/grand_modern_kitchen_1796188382857.jpg',
    imageAlt:
      'Grand modern Tamil Nadu modular kitchen with a white veined quartz waterfall island, fluted walnut base drawers, seamless matte taupe full-height loft cabinets, and warm under-cabinet LED lighting',
    enquiryScope: 'Modular Kitchen',
    featured: true,
    imageWidth: 1376,
    imageHeight: 768,
    details: [
      {
        x: 47,
        y: 22,
        title: 'Full-height loft storage',
        text: 'Overhead lofts run to the ceiling, so rarely used vessels stay out of the way.',
      },
      {
        x: 34,
        y: 45,
        title: 'Warm under-cabinet lighting',
        text: 'Concealed LED strips light the counter evenly with no visible fittings.',
      },
      {
        x: 81,
        y: 72,
        title: 'Soft-close drawers',
        text: 'Deep drawers on branded channels that take heavy vessels and close gently.',
      },
    ],
  },
  {
    id: 'tv-wall-display',
    title: 'Backlit TV feature wall and display units',
    category: 'Pooja and TV units',
    summary:
      'Living room TV wall finished with a marble-look center panel, fluted warm wood side slats with concealed warm LED strips, floating console drawers, and lit glass display cabinets.',
    highlights: [
      'Warm vertical LED lighting concealed neatly inside wood slats',
      'Tall glass-front display cabinets for idols and family decor',
      'Floating wooden TV console with clutter-free cable routing',
    ],
    imageSrc: '/src/assets/images/real_chennai_tv_wall_1795857020948.jpg',
    imageAlt:
      'Contemporary Tamil Nadu living room TV feature wall with fluted wood slats, warm LED lighting, marble backdrop, and lit glass display cabinets',
    enquiryScope: 'Pooja Room / TV Unit',
    imageWidth: 1200,
    imageHeight: 896,
    details: [
      {
        x: 33,
        y: 38,
        title: 'LED inside fluted slats',
        text: 'Warm vertical light tucked inside the wood slats, with no exposed strips.',
      },
      {
        x: 78,
        y: 46,
        title: 'Lit display cabinets',
        text: 'Tall glass-front units with shelf lighting for idols, books and family decor.',
      },
      {
        x: 48,
        y: 74,
        title: 'Floating console',
        text: 'A wall-hung console with drawers and hidden cable routing, so the floor stays clear.',
      },
    ],
  },
  {
    id: 'carved-pooja-unit',
    title: 'Decorative peacock pooja unit',
    category: 'Pooja and TV units',
    summary:
      'Peaceful home pooja mandapam with matte double doors featuring traditional peacock and diya lattice cutouts, warm golden backlighting, handy storage drawer, and side glass niches for lamps.',
    highlights: [
      'Precision decorative peacock and diya lattice door work',
      'Warm golden interior lighting highlighting brass lamps and idols',
      'Bottom drawer storage for pooja essentials and daily convenience',
    ],
    imageSrc: '/src/assets/images/real_chennai_pooja_unit_1795857021813.jpg',
    imageAlt:
      'South Indian home pooja room cabinet with pearl-grey decorative peacock lattice doors, warm wood frame, and lit side glass shelves',
    enquiryScope: 'Pooja Room / TV Unit',
    imageWidth: 1200,
    imageHeight: 896,
    details: [
      {
        x: 42,
        y: 40,
        title: 'Peacock lattice doors',
        text: 'Precision-cut peacock and diya patterns, backlit so they glow during evening pooja.',
      },
      {
        x: 74,
        y: 31,
        title: 'Lit glass niches',
        text: 'Side niches with warm spotlights for brass lamps and idols.',
      },
      {
        x: 56,
        y: 85,
        title: 'Drawer for essentials',
        text: 'A full-width drawer keeps camphor, wicks and incense close at hand.',
      },
    ],
  },
  {
    id: 'bedroom-wardrobe',
    title: 'Full-height bedroom wardrobes and loft',
    category: 'Wardrobes',
    summary:
      'Floor-to-ceiling bedroom wardrobes with seamless overhead loft storage, warm matte beige shutters accented by slim wood vertical trims, long easy-grip handles, and calm ceiling cove lighting.',
    highlights: [
      'Ceiling-height loft cabinets maximizing every inch of storage',
      'Even door alignment with sturdy hinges that stay smooth for years',
      'Warm matte finish paired with slim solid-wood accent trims',
    ],
    imageSrc: '/src/assets/images/real_chennai_wardrobe_1795857024068.jpg',
    imageAlt:
      'Floor-to-ceiling bedroom wardrobe in matte beige with vertical wood trim accents, matching overhead loft storage, and warm ceiling cove light',
    enquiryScope: 'Wardrobes and Bedrooms',
    imageWidth: 1200,
    imageHeight: 896,
    details: [
      {
        x: 38,
        y: 18,
        title: 'Ceiling-height lofts',
        text: 'Loft shutters line up with the wardrobe below for one clean, continuous wall.',
      },
      {
        x: 21,
        y: 62,
        title: 'Solid-wood trims',
        text: 'Slim vertical wood trims double as long, easy-grip handles.',
      },
      {
        x: 67,
        y: 10,
        title: 'Cove lighting',
        text: 'A false-ceiling cove adds soft, indirect light across the shutters.',
      },
    ],
  },
  {
    id: 'commercial-space',
    title: 'Modern commercial space and display interiors',
    category: 'Living and commercial',
    summary:
      'Neat, welcoming commercial space interior featuring a custom fluted-wood billing counter, illuminated built-in wall display shelves, clean ceiling spotlights, and organized floor layout.',
    highlights: [
      'Custom fluted-wood reception and billing counter built in-house',
      'Warm lit wall shelving designed for attractive product display',
      'Durable commercial finishing built for daily customer footfall',
    ],
    imageSrc: '/src/assets/images/real_chennai_shop_1795857024923.jpg',
    imageAlt:
      'Clean modern commercial space interior in Tamil Nadu with custom fluted wood counter, backlit wooden display shelves, and recessed ceiling spotlights',
    enquiryScope: 'Commercial Spaces',
    imageWidth: 1376,
    imageHeight: 768,
    details: [
      {
        x: 65,
        y: 78,
        title: 'Fluted billing counter',
        text: 'Built in our own workshop, with a hard-wearing top for daily use.',
      },
      {
        x: 84,
        y: 33,
        title: 'Lit display shelving',
        text: 'Warm LED under each shelf makes products stand out from across the store.',
      },
      {
        x: 71,
        y: 12,
        title: 'Track spotlights',
        text: 'Adjustable ceiling spots so the lighting can follow changing displays.',
      },
    ],
  },
];

/**
 * The business address in parts. The footer line, the Maps link and the
 * structured data (src/lib/schema.ts) are all built from this, so the
 * address can't drift between them. Change the PIN here only.
 */
export const BUSINESS_ADDRESS = {
  street: 'No. 16, Ganapathy Nagar 1st Street, Sriperumbudur Main Road',
  locality: 'Kundrathur',
  subLocality: 'Kavanur',
  region: 'Tamil Nadu',
  postalCode: '600089',
  country: 'IN',
} as const;

export const CONTACT_INFO = {
  companyName: 'MN Interiors',
  phoneDisplay: '+91 98403 84824',
  phoneLocal: '098403 84824',
  phoneHref: 'tel:+919840384824',
  whatsappNumber: '919840384824',
  whatsappHref:
    'https://wa.me/919840384824?text=Hi%20MN%20Interiors%2C%20I%20would%20like%20to%20enquire%20about%20interior%20work%20in%20Tamil%20Nadu.',
  mapsHref:
    `https://www.google.com/maps/search/?api=1&query=MN+INTERIORS+No.16+Ganapathy+Nagar+1st+Street+Kundrathur+Kavanur+Tamil+Nadu+${BUSINESS_ADDRESS.postalCode}`,
  addressLine1: BUSINESS_ADDRESS.street,
  addressLine2: `${BUSINESS_ADDRESS.locality}, ${BUSINESS_ADDRESS.subLocality}, ${BUSINESS_ADDRESS.region} ${BUSINESS_ADDRESS.postalCode}`,
  hours: 'Open daily · Closes 9:00 PM',
  website: 'mninteriors.org',
  siteUrl: 'https://mninteriors.org/',
  googleRating: '4.9',
} as const;

/** What happens after someone gets in touch (facts from the FAQ answers). */
export const NEXT_STEPS = [
  { title: 'Get in touch', text: 'Call, WhatsApp or send a quick enquiry.' },
  { title: 'Consultation call', text: 'We talk through your space, ideas and budget.' },
  { title: 'Clear estimate', text: 'A room-wise estimate, with no obligation.' },
];

export const MARQUEE_ITEMS: string[] = [
  '20+ years of craftsmanship',
  '4.9 ★ Google rated',
  '1556+ projects completed',
  'Own in-house workshop',
  '10-year warranty',
  'Residential and commercial spaces',
  'Call or WhatsApp +91 98403 84824',
  'Book a consultation call',
];

export const STATS_BAND: StatItem[] = [
  {
    value: '20+',
    caption: 'Years of interior craftsmanship',
    count: { to: 20, finalSuffix: '+' },
  },
  {
    value: '4.9 ★',
    caption: 'Rated by our clients on Google',
    count: { to: 4.9, decimals: 1, finalSuffix: ' ★' },
  },
  {
    value: '10 years',
    caption: 'Warranty on our workmanship and woodwork',
    count: { to: 10, suffix: ' years' },
  },
  {
    value: '1556+',
    caption: 'Residential and commercial projects completed',
    count: { to: 1556, finalSuffix: '+' },
  },
];

export const SIGNATURE_ROOMS: RoomScope[] = [
  {
    tag: 'Most popular',
    title: 'Modular and custom kitchens',
    body: 'Statement kitchens tailored for everyday South Indian cooking—pairing veined quartzite islands, seamless ceiling lofts, fluted-glass pantry units, and smooth soft-close drawers built for heavy vessels.',
    spec: 'Waterproof and easy to maintain',
    hot: true,
    roomLabel: 'Kitchen',
    shortLabel: 'Kitchens',
    ctaNoun: 'kitchens',
    imageSrc: '/src/assets/images/luxury_service_kitchen_1796193633594.jpg',
    imageAlt:
      'Luxury contemporary modular kitchen with a veined quartzite waterfall island, fluted walnut base paneling, seamless smoked oak and matte champagne loft cabinets, and a backlit fluted-glass pantry unit',
    enquiryScope: 'Modular Kitchen',
  },
  {
    tag: 'Custom storage',
    title: 'Wardrobes and master bedrooms',
    body: 'Floor-to-ceiling tinted glass and walnut wardrobes, integrated backlit marble dressers, fluted headboard walls, and full loft storage custom-fitted cleanly to your bedroom walls.',
    spec: 'Smooth doors and smart storage',
    roomLabel: 'Bedroom',
    shortLabel: 'Wardrobes',
    ctaNoun: 'wardrobes',
    imageSrc: '/src/assets/images/luxury_service_wardrobe_1796193681800.jpg',
    imageAlt:
      'Luxury contemporary master bedroom with floor-to-ceiling smoked glass and walnut backlit wardrobes, an integrated marble dressing vanity with halo mirror, and a fluted walnut and stone headboard wall',
    enquiryScope: 'Wardrobes and Bedrooms',
  },
  {
    tag: 'Traditional and modern',
    title: 'Pooja rooms and mandapams',
    body: 'Serene, bespoke pooja sanctuaries crafted in seasoned Burma teak with carved pillars, brass jaali panels, backlit onyx stone backdrops, and concealed storage drawers for lamps and pooja essentials.',
    spec: 'Crafted with care and detail',
    roomLabel: 'Pooja',
    shortLabel: 'Pooja rooms',
    ctaNoun: 'pooja rooms',
    imageSrc: '/src/assets/images/luxury_service_pooja_1796193637181.jpg',
    imageAlt:
      'Luxury South Indian home carved Burma teak pooja mandapam with brass geometric jaali panels, backlit honey-onyx marble backdrop, floating carved drawer console, and traditional brass lamps',
    enquiryScope: 'Pooja Room / TV Unit',
  },
  {
    tag: 'Residential and commercial',
    title: 'TV units, living and commercial spaces',
    body: 'Architectural TV feature walls combining bookmatched marble and warm timber louvers, backlit crockery display units, false ceilings, complete home interiors, and refined commercial space interiors.',
    spec: 'Residential and commercial',
    roomLabel: 'Living',
    shortLabel: 'Living & commercial',
    ctaNoun: 'living rooms',
    imageSrc: '/src/assets/images/luxury_service_living_1796193641559.jpg',
    imageAlt:
      'Luxury contemporary living hall with a floor-to-ceiling bookmatched marble and vertical walnut louver TV feature wall, floating stone console, and backlit glass crockery display unit',
    enquiryScope: 'Pooja Room / TV Unit',
  },
  {
    tag: 'Spa-grade finishes',
    title: 'Luxury bathrooms and vanities',
    body: 'Moisture-resistant fluted teak floating vanities, bookmatched marble countertops, halo-lit mirrors, and clean frameless glass shower partitions crafted for lasting daily comfort.',
    spec: 'Marine-grade waterproof build',
    roomLabel: 'Bath',
    shortLabel: 'Bath',
    ctaNoun: 'bathrooms',
    imageSrc: '/src/assets/images/luxury_service_bath_1796193711963.jpg',
    imageAlt:
      'Luxury spa-style contemporary bathroom with a floating fluted teak double vanity, veined marble countertop, twin backlit mirrors, brushed brass taps, and a frameless glass rain shower enclosure',
    enquiryScope: 'Full Home Interiors',
  },
  {
    tag: 'Guest & study suites',
    title: 'Second bedrooms and study units',
    body: 'Full-height matte and oak wardrobes that flow seamlessly into floating study desks, warm backlit bookshelves, and slatted headboard walls—maximizing space for family or guests.',
    spec: 'Wardrobe and study in one',
    roomLabel: 'Bedroom 2',
    shortLabel: 'Bedroom 2',
    ctaNoun: 'second bedrooms',
    imageSrc: '/src/assets/images/luxury_service_bedroom2_1796193643304.jpg',
    imageAlt:
      'Luxury contemporary second bedroom with a floor-to-ceiling matte taupe and warm oak wardrobe integrated into a floating study desk, backlit shelving, and a vertical oak slatted headboard wall',
    enquiryScope: 'Wardrobes and Bedrooms',
  },
  {
    tag: 'Crockery & dining',
    title: 'Dining rooms and crockery units',
    body: 'Bespoke dining spaces anchored by floor-to-ceiling walnut and fluted-glass crockery units, warm backlit display shelves, marble buffet counters, and subtle cove lighting built for family gatherings.',
    spec: 'Custom crockery and buffet storage',
    roomLabel: 'Dining',
    shortLabel: 'Dining',
    ctaNoun: 'dining rooms',
    imageSrc: '/src/assets/images/luxury_service_dining_1796707883906.jpg',
    imageAlt:
      'Luxury contemporary dining room with an eight-seater honed travertine marble table on a fluted walnut base, floor-to-ceiling backlit fluted-glass crockery units, marble buffet counter, linear brass pendant, and tropical garden view',
    enquiryScope: 'Full Home Interiors',
  },
];

export const CHENNAI_BENCHMARKS: ProjectBenchmark[] = [
  {
    title: 'Complete family home interiors',
    meta: 'Kitchen, wardrobes, TV wall and pooja unit',
    summary:
      'Custom modular kitchen, bedroom wardrobes with loft storage, warm backlit living room TV unit with glass display shelves, and a decorative carved pooja mandapam.',
    result: 'Completed neatly as promised',
    stamp: 'Done as promised',
    imageSrc: '/src/assets/images/real_chennai_tv_wall_1795857020948.jpg',
    imageAlt:
      'Living room TV feature wall with fluted wood slats, warm LED lighting and lit glass display cabinets',
    enquiryScope: 'Full Home Interiors',
    featured: true,
  },
  {
    title: 'Practical 3BHK apartment',
    meta: 'Full home interiors · Designed to budget',
    summary:
      'Bright, practical interior design planned carefully around the family’s budget—with durable plywood cabinets, smooth matte finishes, and smart storage in every room.',
    result: '100% within agreed budget',
    stamp: 'Within budget',
    imageSrc: '/src/assets/images/real_chennai_wardrobe_1795857024068.jpg',
    imageAlt:
      'Floor-to-ceiling matte beige bedroom wardrobe with wood trim accents and loft storage',
    enquiryScope: 'Full Home Interiors',
  },
  {
    title: 'Neat and organized commercial space interiors',
    meta: 'Custom displays, counters and lighting',
    summary:
      'Full commercial space interior built for daily customer footfall—clean counters, organized shelving, attractive lighting, and durable finishing delivered right on schedule.',
    result: 'Rated 5 ★ for workmanship',
    stamp: 'Rated 5 ★',
    imageSrc: '/src/assets/images/real_chennai_shop_1795857024923.jpg',
    imageAlt:
      'Commercial space with a fluted wood counter, backlit wooden display shelves and ceiling spotlights',
    enquiryScope: 'Commercial Spaces',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'I am extremely happy and satisfied with the work done by the MN Interiors team for my home. They have done a wonderful job, paying attention to the details and ensuring that the final outcome reflects my expectations. What I particularly appreciate is their flexibility and willingness to listen to my ideas, accommodate changes, and make adjustments based on my comfort and preferences. Thank you for making my house feel more like a home!',
    name: 'Divya',
    role: 'Homeowner · Home interiors',
    source: 'Verified 5 ★ Google review',
    featured: true,
  },
  {
    quote:
      'We are extremely happy with the interior work done for our shop with M.N Interiors. The workmanship, finishing, and overall design were excellent. The team was professional, friendly, and cooperative throughout the project. They understood our requirements and delivered the work beautifully. The shop looks neat, attractive, and well-organized. Highly recommended for anyone looking for quality interior work!',
    name: 'R&D Enterprises',
    role: 'Commercial space interiors',
    source: 'Verified 5 ★ Google review',
  },
  {
    quote:
      'I recently got my home interiors done by M.N. Interiors, and I’m really happy with the overall work. The design, finishing, material quality, and execution were all very good. The team was professional, responsive, and completed the work neatly as promised. They understood our requirements well and gave a beautiful, practical design within our budget. Highly recommended!',
    name: 'Praveen Civil',
    role: 'Homeowner · Full home interiors',
    source: 'Verified 5 ★ Google review',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'Where is MN Interiors located, and which areas do you cover?',
    answer:
      `Our office and workshop are located at ${BUSINESS_ADDRESS.street}, ${BUSINESS_ADDRESS.locality}, ${BUSINESS_ADDRESS.subLocality} ${BUSINESS_ADDRESS.postalCode} (open daily until 9:00 PM). We take up residential and commercial space projects across the region.`,
  },
  {
    question: 'How can I contact you directly for a quick enquiry?',
    answer:
      'You can call or WhatsApp us directly on +91 98403 84824 (098403 84824), or click any "Get a free quote" button on this page to send us your details. We will get back to you promptly.',
  },
  {
    question: 'What happens on the consultation call?',
    answer:
      'We talk through your space, your ideas and your budget, and explain how we would build it. If you want to go ahead, we take measurements and share a clear room-wise estimate, with no obligation.',
  },
  {
    question: 'Do you handle both residential and commercial spaces?',
    answer:
      'Yes! We handle complete home interiors (2BHK, 3BHK, independent houses), individual requirements like modular kitchens, wardrobes, TV units, and pooja rooms, as well as neat, well-organized commercial space interiors.',
  },
  {
    question: 'What does your 10-year warranty cover?',
    answer:
      'Our 10-year warranty covers workmanship and core woodwork against manufacturing defects, peeling, or structural issues under normal use. Since we have our own permanent office and workshop, you can reach us easily whenever you need support.',
  },
  {
    question: 'Can we visit your workshop before finalizing?',
    answer:
      'Of course! We welcome families and business owners to visit us at No. 16, Ganapathy Nagar 1st Street, Sriperumbudur Main Road, Kundrathur, Kavanur. Seeing live work in progress and touching the finishes yourself is the best way to judge our craftsmanship.',
  },
];

/** Completed projects figure used across the site */
export const HOMES_DONE = 1556;

/**
 * "Meet our MD" section. `name` is shown as the signature;
 * while it is empty the signature reads "Our Managing Director".
 * The message is a draft written from facts already on the site — the MD should approve or rewrite it.
 */
export const MD_PROFILE = {
  name: 'SM. Samy',
  role: 'Managing Director, MN Interiors',
  headline: 'A Message from the',
  headlineAccent: 'Managing Director',
  message: [
    'At MN Interiors, we believe that exceptional interiors are built on quality, trust and attention to detail.',
    'With over 20 years of experience, our commitment is to deliver thoughtfully designed spaces with superior craftsmanship and lasting value.',
  ],
  closing: 'Thank you for trusting MN Interiors.',
  imageSrc: '/src/assets/images/md_portrait.jpg',
  imageAlt: 'Managing Director of MN Interiors',
};
