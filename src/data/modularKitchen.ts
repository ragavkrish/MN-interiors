import type { FaqItem } from './content';

/** Content for /services/modular-kitchens. To swap a photo, change its `src`. */

type Point = [number, number];

export interface KitchenLayout {
  id: string;
  name: string;
  text: string;
  suits: string;
  watch: string;
  /** Plan drawing, in a 480 × 380 box. Counters are [x, y, width, height]. */
  counters: [number, number, number, number][];
  fridge: Point;
  sink: Point;
  hob: Point;
  labels: { fridge: Point; sink: Point; hob: Point };
  stools?: Point[];
  door?: 'bottom' | 'right';
}

const TOP: [number, number, number, number] = [40, 40, 400, 58];
const LEFT: [number, number, number, number] = [40, 98, 58, 242];

export const KITCHEN_LAYOUTS: KitchenLayout[] = [
  {
    id: 'straight',
    name: 'Straight',
    text: 'Everything on one wall. It takes the least floor space and leaves the rest of the room open.',
    suits: 'Small apartments, and kitchens open to the hall',
    watch: 'Counter space is short, so lofts and drawers have to work harder',
    counters: [TOP],
    fridge: [69, 69],
    sink: [220, 69],
    hob: [370, 69],
    labels: { fridge: [69, 122], sink: [220, 122], hob: [370, 122] },
  },
  {
    id: 'parallel',
    name: 'Parallel',
    text: 'Two counters facing each other. Cook on one side, wash and cut on the other, with everything a step away.',
    suits: 'Long, narrow kitchens, often with a utility at the end',
    watch: 'Two people need room to pass between the counters',
    counters: [TOP, [40, 282, 400, 58]],
    fridge: [69, 69],
    sink: [290, 69],
    hob: [180, 311],
    labels: { fridge: [69, 122], sink: [290, 122], hob: [234, 316] },
    door: 'right',
  },
  {
    id: 'l-shaped',
    name: 'L-shaped',
    text: 'Two walls joined at a corner. There is good counter space on both sides, and the middle of the room stays free.',
    suits: 'Most 2BHK and 3BHK kitchens',
    watch: 'The corner cabinet needs a pull-out, or it becomes dead space',
    counters: [TOP, LEFT],
    fridge: [69, 311],
    sink: [69, 190],
    hob: [270, 69],
    labels: { fridge: [128, 316], sink: [120, 195], hob: [270, 122] },
  },
  {
    id: 'u-shaped',
    name: 'U-shaped',
    text: 'Counters on three walls. It gives the most storage and lets two people cook without crossing each other.',
    suits: 'Larger, closed kitchens and joint families',
    watch: 'It has two corners to plan, and needs a wide enough room',
    counters: [TOP, LEFT, [382, 98, 58, 160]],
    fridge: [69, 311],
    sink: [230, 69],
    hob: [411, 190],
    labels: { fridge: [128, 316], sink: [230, 122], hob: [360, 195] },
  },
  {
    id: 'island',
    name: 'Island',
    text: 'An L-shaped kitchen with a separate counter in the middle, for prep, serving and quick breakfasts.',
    suits: 'Open kitchens in villas and independent houses',
    watch: 'Leave clear walking space on every side of the island',
    counters: [TOP, LEFT, [208, 176, 170, 62]],
    fridge: [69, 311],
    sink: [69, 190],
    hob: [285, 69],
    labels: { fridge: [128, 316], sink: [120, 195], hob: [285, 122] },
    stools: [
      [248, 258],
      [289, 258],
      [330, 258],
    ],
  },
];

/** Order matches the drawing beside it, top to bottom. */
export const KITCHEN_LAYERS = [
  { title: 'Lofts', text: 'Festival vessels and spare tins go up here, right to the ceiling, so dust has nowhere to settle.' },
  { title: 'Wall cabinets', text: 'Daily plates, glasses and masala at eye level. A strip light underneath keeps the counter bright.' },
  { title: 'Counter and splashback', text: 'Clear space beside the hob, sockets where the mixie sits, and a wall that wipes clean after tempering.' },
  { title: 'Drawers and base units', text: 'Deep drawers for kadais and cookers, shallow ones for spoons, a pull-out for oil bottles. Soft-close channels carry the weight.' },
];

const GRAND = '/src/assets/images/grand_modern_kitchen_1796188382857.jpg';
const LUXURY = '/src/assets/images/luxury_service_kitchen_1796193633594.jpg';
const REAL = '/src/assets/images/real_chennai_kitchen_1795857019817.jpg';
const U_SHAPE = '/src/assets/images/mn_kitchen_showcase_1795762703455.jpg';
const FAMILY = '/src/assets/images/service_chennai_kitchen_1795857642289.jpg';

export const KITCHEN_HERO = {
  src: GRAND,
  alt: 'Modular kitchen with walnut-finish drawers, matte cabinets up to the ceiling and a veined quartz island',
};

/** Close-ups cut from the kitchen photos: `zoom` magnifies, `focus` is the point to zoom in on. */
export const SURFACES = [
  { name: 'Matte shutters', where: 'Lofts and wall cabinets', src: GRAND, alt: 'Plain matte taupe cabinet shutters', zoom: 3.4, focus: '47% 22%' },
  { name: 'Wood grain', where: 'Drawers and base units', src: GRAND, alt: 'Walnut wood-grain drawer fronts', zoom: 4, focus: '89% 83%' },
  { name: 'Quartz', where: 'Counters, islands and splashbacks', src: GRAND, alt: 'White quartz with soft brown veins', zoom: 4.2, focus: '53% 87%' },
  { name: 'Lit glass', where: 'Crockery and display units', src: LUXURY, alt: 'Glass-front crockery cabinet with warm shelf lighting', zoom: 3.2, focus: '94% 44%' },
];

export const FINISHES = [
  { name: 'Laminate', look: 'Matte, wood grain or plain colours', living: 'Takes daily knocks and heat well, and wipes clean easily', cost: 'Lowest' },
  { name: 'Acrylic', look: 'Glossy and reflective, deep colour', living: 'Easy to wipe, but fingerprints and fine scratches show more', cost: 'Higher' },
  { name: 'PU paint', look: 'Smooth painted finish in any shade', living: 'Can be touched up later, but needs gentler handling', cost: 'Highest' },
];

export const KITCHEN_GALLERY = [
  { title: 'U-shaped kitchen in teak tones', src: U_SHAPE, alt: 'U-shaped kitchen with teak-tone drawers, cream wall cabinets and a white counter by the window' },
  { title: 'L-shaped kitchen with deep drawers', src: REAL, alt: 'L-shaped apartment kitchen with deep wood-finish drawers open under the hob' },
  { title: 'Family kitchen with a black counter', src: FAMILY, alt: 'A woman cooking in an L-shaped kitchen with oak-finish cabinets, cream lofts and a black counter' },
  { title: 'Island kitchen with a lit glass unit', src: LUXURY, alt: 'Island kitchen with a stone counter, fluted wood panels and a lit glass crockery unit' },
];

export const COST_DRIVERS = [
  { title: 'Running length', text: 'How many feet of cabinets you need, and whether lofts go up to the ceiling.' },
  { title: 'Shutter finish', text: 'Laminate costs the least. Acrylic and PU paint cost more.' },
  { title: 'Drawers and fittings', text: 'Drawers cost more than plain shelves, and corner units and tall pull-outs add to that.' },
  { title: 'Counter and appliances', text: 'Granite or quartz, plus built-in units for a hob, chimney, oven or microwave.' },
];

export const KITCHEN_STEPS = [
  { title: 'Talk', text: 'Tell us how you cook, who cooks, and what you want to spend.' },
  { title: 'Measure and plan', text: 'We measure the room, fix the layout, and give you a clear estimate.' },
  { title: 'Build', text: 'Your cabinets are made in our workshop. You can visit and see them.' },
  { title: 'Fit', text: 'We install and align everything in your home, backed by a 10‑year warranty.' },
];

export const KITCHEN_FAQS: FaqItem[] = [
  {
    question: 'How much does a modular kitchen cost in Chennai?',
    answer:
      'It depends on the length of the cabinets, the shutter finish, the fittings and the counter. Send us your kitchen size or a photo on WhatsApp and we will talk it through, then give you a clear estimate after measuring, with no obligation.',
  },
  {
    question: 'Which material is best for a kitchen in Chennai?',
    answer:
      'Waterproof plywood is the safer choice for the cabinets, because kitchens here deal with humidity as well as water from the sink. For shutters, laminate is the practical pick for heavy daily cooking.',
  },
  {
    question: 'Can you redo an old kitchen, or only new homes?',
    answer:
      'Both. For an older kitchen, send us a few photos first so we can see the counter, plumbing and electrical points before we talk about what to keep and what to change.',
  },
  {
    question: 'Can I see the finishes before I decide?',
    answer:
      'Yes. Visit our workshop on Sriperumbudur Main Road, Kundrathur. You can touch the finishes and see work in progress. We are open daily until 9 PM.',
  },
  {
    question: 'What does the 10-year warranty cover?',
    answer:
      'It covers workmanship and core woodwork against manufacturing defects, peeling or structural issues under normal use.',
  },
];
