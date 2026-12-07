/**
 * The UG page as published on Storyblok (ssx.storyblok.sclr.ac/school-of-business/ug-programme, read 6 Dec 2026):
 * its section order, copy and pictures, fed into the repo's existing sections. Only the theme and type differ
 * (Forest, Source Serif 4: see app/layout.tsx and app/forest-theme.css). Every entry spreads the repo's own
 * content and changes only what Storyblok shows differently.
 */
import type { HeroFrameContent } from '@/content/home';
import type { NavContent } from '@/sections/site/navdata';
import { SSB_NAV } from '@/sections/site/navdata';
import { admissionsV4 } from './admissions';
import { deckAiProducts, deckClose, deckHero, deckInternshipStats } from './deck';
import { ugC_global, ugC_intern } from './ug';
import { campusLife, superMentors } from './community';
import { v4_aiBuilt, v4_built, v4_marks, v4_business, v4_heads, v4_trips } from './v4';
import { v7_labVentures } from './v7-people';
import { v7_admissions, v7_heads, v7_outcomes } from './v7';

/** Storyblok's own asset host, so the cards show the same pictures. */
const SB = 'https://ssx.storyblok.sclr.ac/ssx-assets/storyblok/f/295113574620426';
const img = (path: string, w = 960) => `${SB}/${path}/m/${w}x0/filters:quality(75)/`;

const APPLY = 'https://www.scaler.com/school-of-business/admission/';

/**
 * Storyblok's pictures over the repo's (re-read 7 Dec 2026, after the team's edits that morning): every
 * string in `obj` that `map` names is swapped for Storyblok's file, and a swapped picture is recentred
 * (the repo's crops were set for its own photos).
 */
function swap<T>(obj: T, map: Readonly<Record<string, string>>): T {
  if (typeof obj === 'string') return (map[obj] ?? obj) as T;
  if (Array.isArray(obj)) return obj.map((o) => swap(o, map)) as T;
  if (obj && typeof obj === 'object') {
    let hit = false;
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(obj)) {
      const nv = swap(v, map);
      if (typeof v === 'string' && nv !== v) hit = true;
      out[k] = nv;
    }
    if (hit && 'position' in out) out.position = '50% 50%';
    return out as T;
  }
  return obj;
}

export const sb_deadline = {
  message: 'Early bird applications close on 20 Dec',
  shortMessage: 'Early bird closes 20 Dec',
  to: '2026-12-20T23:59:00+05:30',
  label: '20 Dec, 11:59 PM IST',
};

export const sb_nav: NavContent = {
  ...SSB_NAV,
  links: [
    { label: 'Home', href: 'https://www.scaler.com/school-of-business/' },
    { label: 'Admission & Fees', href: '#admissions' },
    { label: 'Program', href: '#dk-usp-title' },
    { label: 'Internship', href: '#internship' },
    { label: 'Campus Life', href: '#campus-title' },
    { label: 'Events', href: '#sessions' },
    { label: 'Career Roadmap', href: '#placements-showcase' },
    { label: 'Guide', href: '#faq-title' },
    { label: 'FAQs', href: '#faq-title' },
  ],
  secondary: { label: 'Login', href: '#login' },
  primary: { label: 'Apply now', href: APPLY },
};

export const sb_hero: HeroFrameContent = {
  ...deckHero,
  deadline: {
    message: 'Early bird intake closes 31 Dec 2026',
    shortMessage: 'Early bird closes 31 Dec',
    to: '2026-12-31T23:59:00+05:30',
    label: '31 Dec, 11:59 PM IST',
  },
  eyebrow: '',
  title: 'A UG Programme built for the next generation of founders & business leaders',
  line: ['Learn by building businesses', 'Taught by CXOs & founders', 'AI-proof curriculum'],
  primaryCta: { label: 'Apply now', href: APPLY },
  secondaryCta: { label: 'Download brochure', href: '#brochure' },
  secondaryIcon: 'download',
  logosLabel: 'Built by 100+ industry leaders from',
  // each brand's mark in white on the forest tile, as /v4 (public/logos/fold-white/)
  // Storyblok's five marks (the tiles hold still: no other logos to flip to)
  logos: deckHero.logos.map((l) => ({ ...l, src: l.src.replace('/fold/', '/fold-white/') })),
  flipLogos: [
    { name: 'BCG', src: img('315x276/f4a7a6dd44/fold-bcg.png', 192) },
    { name: 'ISB', src: img('324x276/7f07680743/fold-isb.png', 192) },
    { name: 'IIM Ahmedabad', src: img('177x276/98081c4c03/fold-iima.png', 177) },
    { name: 'McKinsey & Company', src: img('483x276/5a0b46e741/fold-mckinsey.png', 192) },
    { name: 'Bain & Company', src: img('873x273/9012e37198/image-1749.png', 192) },
  ],
  backedBy: undefined,
  facts: [
    { label: '', value: '4 years', caption: 'incl Internship & study abroad' },
    { label: '', value: 'Bangalore', caption: "New-age campus at India's Silicon Valley" },
    { label: '', value: 'Only 100', caption: 'Highly talented peers' },
  ],
  video: {
    ...deckHero.video,
    src: 'https://d2beiqkhq929f0.cloudfront.net/public_assets/assets/000/251/734/original/ssb-hero-film.mp4?1793885954',
    poster: img('1920x1080/d048da3d01/hero-film-poster.jpg', 1920),
  },
};

/** "6 Pillars of the Program": six illustrated cards in a sideways row. */
export const sb_pillarsHead = {
  eyebrow: 'Pillars',
  title: '6 Pillars of the Program',
  sub: 'To help you Learn, Build and Grow with the best',
};
export const sb_pillars = {
  title: '6 Pillars of the Program',
  items: [
    {
      title: 'Top 1% - Learn from the best in business and education',
      text: 'Learn from real industry leaders and professors from leading educational institutions',
      image: img('1535x1024/631c351574/image.webp'),
    },
    {
      title: '4 Real Businesses, Built by you',
      text: 'A MicroSaaS tool, a D2C brand, a content channel and your startup, all with real customers.',
      image: img('1672x941/0182c2bcae/image-2.webp'),
    },
    {
      title: '12+ Global and Pan-India Immersions',
      text: '2+ Global immersions in Singapore, Dubai, etc. and 10+ Indian immersions into industry and cultural experiences',
      image: img('1672x941/3b0b150d49/image-3.webp'),
    },
    {
      title: '4+ No-code AI Products',
      text: 'Build AI agents and products that real businesses use, with no coding background needed.',
      image: img('1400x933/344a62c3f6/ai-term1-laptops.webp'),
    },
    {
      title: "2nd Year - Step into the Founder's Office Internships",
      text: 'Work inside companies, Founder’s office and EIR roles, in India and abroad',
      image: img('2838x1892/c656737a92/image-4.webp'),
    },
    {
      title: '6 + Live Projects with a dedicated Family Business Track',
      text: 'Hands-on problem-solving for leading brands like Mokobara, Ajio, Practo or your family’s business',
      image: img('1600x1067/850b3b03ac/class-group-work.webp'),
    },
  ],
};

/**
 * The pillars in /v4's card design (2026-12-07, the user's call): Storyblok's header, its six cards' titles,
 * lines and photos as published (empty alts, as there), and /v4's row of logos or chips at each card's foot,
 * matched by topic. The immersions' chips carry Storyblok's own figures (2+ global, 10+ Indian), not /v4's.
 */
const PL = (name: string, alt: string, h: number) => ({ src: `/logos/pillars/${name}.png`, alt, h });
export const sb_v4Pillars = {
  eyebrow: sb_pillarsHead.eyebrow,
  title: sb_pillarsHead.title,
  lead: sb_pillarsHead.sub,
  items: sb_pillars.items.map((p) => ({ title: p.title, line: p.text, image: { src: p.image, alt: '' } })),
  // fit: each row's width at 13px (measured 2026-12-07, plus a few px); it turns on the one-line sizing, and the
  // widest (354) sets one size for all six rows (v4-blocks.css)
  details: [
    { fit: 322, logos: [PL('stanford', 'Stanford', 19), PL('oxford', 'Oxford', 22), PL('iima', 'IIM Ahmedabad', 26), PL('isb', 'ISB', 18)] },
    { fit: 274, pills: ['₹5 Cr venture fund', 'VC Demo Days'] },
    { fit: 335, pills: ['2+ global immersions', '10+ Indian immersions'] },
    { fit: 253, logos: [PL('openai', 'OpenAI', 17), PL('meta', 'Meta', 15), PL('google', 'Google', 18)] },
    { fit: 335, pills: ['12+ global internships', '1,200+ hiring partners'] },
    { fit: 354, logos: [PL('ajio', 'AJIO', 17), PL('mokobara', 'Mokobara', 13), PL('practo', 'Practo', 16), PL('hbs', 'Harvard Business School', 22)] },
  ],
};

export const sb_founders = {
  head: {
    eyebrow: 'Founders on campus',
    title: 'India’s best-known founders, in our classrooms.',
    sub: 'They hear pitches, offer to back the best.',
  },
  order: ['Anupam Mittal', 'Ashneer Grover', 'Shantanu Deshpande', 'Kiran Shah', 'Ankur Warikoo'],
  feature: {
    name: 'Ashneer Grover',
    title: 'Stress-tested our student startups',
    line: "On Scaler's campus he told students where to put their time and energy, starting with a clear objective.",
    youtube: {
      id: 'axb6kdgvFAg',
      poster: img('1672x941/a7e443d00f/ashneer-grover-and-woman-in-green-spotlight.webp'),
      label: 'At Scaler Campus',
    },
  },
  avatars: {
    'Anupam Mittal': img('1200x738/b7dc05895a/anupam-mittal-closeup.jpg', 96),
    'Ashneer Grover': img('1024x1279/a0f2ffefba/ashneer-grover-closeup.jpg', 96),
    'Shantanu Deshpande': img('1200x1650/c216fc0fc2/shantanu-deshpande-closeup.png', 96),
    'Kiran Shah': img('1200x738/52dff7b728/kiran-shah-closeup.jpg', 96),
    'Ankur Warikoo': img('700x700/eaff1aa478/ankur-warikoo-closeup.jpg', 96),
  },
};

export const sb_heads = {
  ...v7_heads,
  built: { ...v4_heads.built, eyebrow: 'Proven outcomes' },
  faculty: {
    eyebrow: 'Faculty',
    title: 'Learn from your future recruiters.|Not just faculty.',
    sub: 'Operators and leaders from BCG, McKinsey, Razorpay, Zomato, PayPal, Flipkart and more teach at SSB.',
  },
  immersions: {
    eyebrow: '',
    title: 'Immersions beyond the classroom.|Factory floors, farms and a creative agency.',
    sub: '',
  },
  global: {
    eyebrow: 'Global immersion',
    title: 'A week abroad, twice.',
    titleTail: 'Years 2 and 3.',
    sub: 'Seven days of AI, industry and culture, ending in a live pitch to a jury.',
  },
  lab: {
    eyebrow: 'Startup ecosystem',
    title: 'Join the heart of the startup ecosystem.|Scaler Innovation Lab.',
    line: 'Network with founders, land internships, and work on real startup projects, 10 steps from your classroom.',
  },
  investors: {
    eyebrow: 'On campus',
    title: 'Investors and founders, on campus.|From Sequoia, Peak XV and more.',
    sub: 'Investors and founders from Sequoia, Peak XV, McKinsey, Cashfree and Lightrock meet SSB students on campus.',
  },
  sessions: {
    eyebrow: 'Sessions',
    title: 'Super Mentor Sessions.|Leaders from Google, Blinkit, PhonePe and OpenAI.',
    sub: 'Mentored by India’s top business leaders.',
  },
  campus: {
    ...v7_heads.campus,
    eyebrow: 'Campus',
    sub: 'Live, learn and grow alongside future founders and leaders.',
  },
};

/** 01 Build 4 real businesses: Storyblok's pictures and ventures. */
const BIZ: Record<string, { image: string; proof: string[] }> = {
  'D2C Brand': {
    image: img('1280x720/93a9901632/r8ub6z5b4ig-hd.webp'),
    proof: [
      'Dream Kit · ₹2 Cr: a STEAM toy brand used by 12,000+ students',
      'Gredo · ₹1 Cr+ ARR: a protein brand live on Zomato and Swiggy',
    ],
  },
  'Hustle Venture': {
    image: img('1280x720/e25c42b4ea/hustle.jpg'),
    proof: [
      'Antimattr · Y Combinator: Voice-first hardware, backed by WTFund',
      'NeoSapiens · Shark Tank India: An AI-native wearable, funded by the Sharks',
    ],
  },
  'Content Channel': {
    image: img('1672x941/b0dfa77916/image.webp'),
    proof: [
      'Tanisha Singhal · 12.6M views: Tech events and resources, 13 brand deals',
      'Shubham Singh · 11.2M views: Bollywood × Business',
    ],
  },
  'MicroSaaS Tool': {
    image: img('1672x941/0fd22ca9da/image-1.webp'),
    proof: [
      'Trackaroo · ₹50L revenue: A Dealership platform used by Tata and Ather',
      'Ather Labs · ₹2L+ MRR: A Fintech startup built by Advith and Arsh',
    ],
  },
};
export const sb_business = {
  ...v4_business,
  eyebrow: undefined,
  title: 'Real customers, real revenue.|Four times over.',
  sub: 'Backed by a ₹5 Cr venture fund and VC Demo Days.',
  cards: ['D2C Brand', 'Hustle Venture', 'Content Channel', 'MicroSaaS Tool'].map((label) => {
    const c = v4_business.cards.find((b) => b.label === label)!;
    const s = BIZ[label];
    return {
      ...c,
      image: s.image,
      video: undefined,
      position: '50% 50%',
      proof: { tag: 'Built by Scaler students', text: s.proof },
    };
  }),
};
export const sb_backing = {
  title: 'Backed at every step.',
  items: [
    {
      title: '₹5Cr startup fund',
      text: 'Committed to student ventures, from the D2C Startup Challenge to the Hustle Program.',
      image: img('800x461/2de517c1ae/d2c-bazaar-800.webp'),
    },
    {
      title: 'VC Demo Days',
      text: 'Pitch to Peak XV, Tiger Global, Y Combinator, Entrepreneur First, Campus Fund and Mela Ventures.',
      image: img('800x463/5394263c4d/why-story-mittal-800.webp'),
    },
    {
      title: 'Shared Innovation Lab',
      text: '10+ startups incubated, ₹10Cr+ in revenue and $1B+ in valuations, on campus.',
      image: img('800x482/c9bdbad3fc/lab-space-800.webp'),
    },
    {
      title: '1:1 mentorship',
      text: 'From leaders at BCG, McKinsey, Paytm, Blinkit, Google, Zomato, Flipkart and Bain.',
      image: img('800x482/cdc1417a97/lab-mentor-800.webp'),
    },
  ],
};

/** 02 Go on industry immersions: the five trips, in Storyblok's order and words. */
const trip = (name: string) => v4_trips.find((t) => t.name === name || t.place === name);
const TRIPS = [
  {
    key: 'Britannia',
    name: 'Inside a biscuit factory',
    description:
      'Walk Britannia’s production lines and see how one of India’s largest food brands plans, makes and ships at scale.',
    image: img('1200x675/e6c81a7219/immersion-britannia.webp'),
    logo: img('341x120/0715388de7/logo-britannia.webp', 224),
    alt: 'Britannia',
  },
  {
    key: 'Swiggy Instamart',
    name: 'Swiggy Instamart',
    description: 'Watch a 10-minute order get picked, packed and dispatched from a dark store.',
    image: img('1200x800/15f2d6650b/image-2.webp'),
    logo: img('2048x663/f0ad79a00f/swiggy-white-logo.png', 224),
    alt: 'Swiggy Instamart',
  },
  {
    key: 'Akshayakalpa',
    name: 'Akshayakalpa',
    description: 'Follow organic milk from farm to fridge, and see how a farmer-first dairy built its brand.',
    image: img('1200x600/397f054b69/immersion-akshayakalpa.webp'),
    logo: img('487x160/d74ff1034c/image-4.webp', 224),
    alt: 'Akshayakalpa',
  },
  {
    key: 'Chickpet',
    name: 'Chickpet & SP Road, Bengaluru',
    description: 'Shadow a shopkeeper and see how India’s wholesale markets price, sell and give credit.',
    image: img('1672x941/f7e7aa04f7/bengaluru-bazaar-ledger-lesson.webp'),
    logo: undefined,
    alt: '',
  },
  {
    key: 'Organic Mandya',
    name: 'From field to shelf',
    description:
      'Walk the fields with Organic Mandya’s farmers and see how organic produce gets from Mandya’s farms to city shelves.',
    image: img('1200x600/4655c2fc67/immersion-organic-mandya.webp'),
    logo: img('311x200/47e99f130a/logo-organic-mandya-white.png', 224),
    alt: 'Organic Mandya',
  },
];
export const sb_trips = TRIPS.map((t) => {
  const base = trip(t.key) ?? v4_trips[0];
  return {
    ...base,
    name: t.name,
    place: t.name,
    description: t.description,
    image: { src: t.image, width: 1200, height: 675, position: '50% 50%' },
    logo: t.logo ? { src: t.logo, alt: t.alt } : undefined,
  };
});
export const sb_immersionFeature = {
  label: 'Domestic immersions',
  title: '3 domestic immersions',
  line: 'Across industries, from Britannia’s factory floor to Akshayakalpa’s organic dairy farm.',
  image: img('1400x931/ee7a18decd/immersion-farm-trip.webp'),
  imageAlt: 'Students on a farm visit',
};
const GLOBAL_FRAMES = [
  '2700x2700/04e3f621da/frame-1430103778.webp',
  '2700x2700/7da8483e6e/frame-1430103777.webp',
  '2700x2700/eb981aec27/frame-1430103779.webp',
  '2700x2700/5e521228f2/frame-1430103780.webp',
];
export const sb_global = {
  ...ugC_global,
  days: ugC_global.days.map((d, i) =>
    GLOBAL_FRAMES[i]
      ? { ...d, image: { ...d.image, src: img(GLOBAL_FRAMES[i], 1400), position: '50% 50%' } }
      : d,
  ),
  ...sb_heads.global,
  pillars: [
    { icon: 'faculty', title: 'Global faculty', text: 'Entrepreneurship and AI, taught in Singapore.' },
    { icon: 'visit', title: 'Industry visits', text: 'Inside Asia’s most developed economy.' },
    { icon: 'jury', title: 'Capstone to a jury', text: 'A live pitch to industry judges.' },
  ],
};

/** 04 Ship 4+ AI products: the intro's three steps as Storyblok words them. */
export const sb_ai = {
  ...deckAiProducts,
  ...v4_heads.ai,
  eyebrow: '',
  steps: [
    {
      ...deckAiProducts.steps[0],
      line: 'AI foundations and no-code business tools from Week 1: 25+ tools, 150+ hours of hands-on practice.',
      badges: ['25+ AI tools', '150+ hours'],
    },
    {
      ...deckAiProducts.steps[1],
      line: '10+ AI workshops and a Scaler AI Labs partnership: frontier AI companies, RL environments and curated datasets.',
      badges: ['10+ AI workshops'],
    },
    {
      ...deckAiProducts.steps[2],
      line: 'Five real AI products built and launched per student before graduation, across 3 hackathons and buildathons.',
      figures: [
        { value: '5', label: 'AI products launched' },
        { value: '3', label: 'Hackathons & buildathons' },
      ],
    },
  ] as typeof deckAiProducts.steps,
  productsTitle: 'Types of products you’ll build',
  products: [
    {
      title: 'Splitwise clone',
      text: 'Split expenses between friends',
      image: img('1200x750/1c3484be9d/product-expense.webp'),
    },
    {
      title: 'Language learning assistant',
      text: 'A voice tutor that listens and corrects',
      image: img('1200x750/c7a0e9452b/product-language.webp'),
    },
    {
      title: 'Negotiation training AI coach',
      text: 'Practise a deal against an AI counterpart',
      image: img('1200x750/05b6ad2a1d/product-negotiation.webp'),
    },
    {
      title: 'Case interview practice tool',
      text: 'Rehearse cases and guesstimates on demand',
      image: img('1200x750/5172ede12b/product-interview.webp'),
    },
    {
      title: 'Party icebreaker AI game',
      text: 'A game that gets a room talking',
      image: img('1200x750/449742cecc/product-party.webp'),
    },
  ],
};
export const sb_aiTerms = {
  ...v4_heads.aiTerms,
  eyebrow: '',
  title: 'Six terms, then Year 4: 500+ hours of applied AI.', subhead: true,
  lede: '',
};

/** 05 Internships: Storyblok's header and three figures. */
export const sb_internHead = {
  eyebrow: '',
  title: 'Internships in Founder’s office roles',
  sub: 'Work inside companies, Founder’s office and EIR roles, in India and abroad.',
};
export const sb_internStats = [
  {
    eyebrow: '',
    figure: ['', '96', '%'],
    label: 'Secured internships by 2nd year',
    caption: 'Secured internships by 2nd year',
  },
  {
    eyebrow: '',
    figure: ['₹', '2L', '/mon'],
    label: 'Highest monthly stipend',
    caption: 'Highest monthly stipend',
  },
  {
    eyebrow: '',
    figure: ['', '12', ''],
    label: 'Global internships, from Bali to New York',
    caption: 'Global internships, from Bali to New York',
  },
] as typeof deckInternshipStats;
const INTERN: [string, string, string, string][] = [
  [
    'Naga Chaitanya',
    'Pocket',
    'YC backed startup in San Francisco (SST)',
    '1672x941/1aeb4a8618/naga-chaitanya-startup-spotlight.webp',
  ],
  [
    'Krishna',
    'Apple Academy',
    'Selected for Apple Academy in his 2nd year (SST)',
    '1672x941/4224ce9513/krishna-apple-academy-workspace-portrait.webp',
  ],
  [
    'Sarosha Pais',
    'Razorpay',
    'Moved from HR into Partnerships (SSB)',
    '1672x941/69de205ddd/sarosha-pais-razorpay-intro.webp',
  ],
  [
    'Sourashish Sarkar',
    'Singapore',
    'Interning in Singapore at ₹2L/month (SST)',
    '1671x941/25cc24893a/sourashish-sarkar_-singapore-internship-profile.webp',
  ],
  [
    'Aashish US',
    'The Whole Truth',
    'Founder to Brand Marketing (SSB)',
    '1670x941/475ebe344e/aashish_-the-whole-truth.webp',
  ],
  [
    'Shruti',
    'Fam (YC-backed)',
    'PM intern on products used by 2 Cr+ people (SST)',
    '1672x941/d09156e6c3/shruti-s-office-portrait.webp',
  ],
  [
    'Akarsh Sharma',
    'Pync',
    'Data Analyst at Uber to Founder’s Office (SSB)',
    '1671x941/68b86276f5/professional-portrait-banner-with-modern-typography.webp',
  ],
  [
    'Om',
    '2 internships at once',
    'Cracked 2 internships in his 2nd year (SST)',
    '1671x941/60bb1b66f6/confident-student-lands-two-internships.webp',
  ],
  [
    'Yukthi N Hanji',
    'Vincere Partners',
    'Data Management to Investment Banking (SSB)',
    '1670x941/5a5eda02bb/corporate-portrait-banner-with-green-border.webp',
  ],
  [
    'Chandana Mendan',
    'SpotDraft',
    'Software Engineer to Associate Product Manager (SSB)',
    '1670x942/8245c1a1f2/chandana-mendan-corporate-intro-banner.webp',
  ],
];
export const sb_internPeople = {
  ...ugC_intern.people,
  items: INTERN.map(([title, tag, text, photo]) => ({
    tag,
    title,
    text,
    photo: img(photo),
    position: '50% 50%',
  })),
} as typeof ugC_intern.people;

/** Admissions: the PGP's block (title, fast track, advisor) with the UG eligibility and six steps. */
export const sb_admissions = {
  ...v7_admissions,
  eyebrow: admissionsV4.eyebrow,
  title: admissionsV4.title,
  titleTail: admissionsV4.titleTail,
  lede: admissionsV4.lede,
  eligibility:
    'Currently in Class XII or passed Class XII in 2026, with a minimum of 60% from a recognised board (CBSE, ISC, state boards, IB, IGCSE or equivalent). Open to all streams.',
  apply: { label: 'Apply now', href: APPLY },
  advisor: admissionsV4.advisor,
  // the process as the UG admission page has it (2026-12-07, the user's ask: match /v4 and the admission page,
  // a line under every step): five steps, the application fee inside the application (Storyblok listed it as
  // a step of its own), each with /v4's one line. Storyblok's fast track was the PG programme's (CAT, XAT,
  // NMAT, SNAP, GMAT); this is the UG admission page's.
  steps: [
    {
      title: 'Information Session',
      text: 'Book a 30-minute live session with the admissions team on the programme, fees and scholarships.',
    },
    {
      title: 'Scholarship & Aptitude Test',
      text: 'Take the 75-minute online proctored SSAT, for admission and scholarship eligibility, within 7 days of the session.',
    },
    {
      title: 'Application Online',
      text: 'Submit your academic records, achievements and a video essay, then pay the application fee.',
    },
    {
      title: 'Interview Rounds',
      text: 'An online interview, then an offline case interview with SSB’s senior leadership.',
    },
    {
      title: 'Offer & Acceptance',
      text: 'Results within 10 days of the interview; confirm your seat within 10 days of the offer.',
    },
  ],
  fastTrack: 'Qualifying JEE, SAT, CUET or IPMAT scores let you skip the SSAT and go straight to the application.',
};

export const sb_close = {
  ...deckClose,
  eyebrow: 'Early bird · Applications close 20 Dec',
  title: 'Build the future.|Don’t just study it.',
  line: 'Applications are open for the next cohort.',
  primaryCta: { label: 'Apply now', href: APPLY },
  secondaryCta: { label: 'Download Placement Report', href: '#placement-report' },
  image: img('1600x1067/d14da62d8f/classroom.webp', 1600),
  imageSmall: img('1600x1067/d14da62d8f/classroom.webp', 400),
  imageAlt: 'SSB students in the lecture hall',
};

export const sb_bottomNav = [
  { label: 'Outcomes', target: 'built' },
  { label: 'Faculty', target: 'people' },
  { label: 'Curriculum', target: 'dk-usp-title' },
  { label: 'Placements', target: 'placements-showcase' },
  { label: 'Admissions', target: 'admissions' },
];

/** Founders: Storyblok's titles and stills (DeckFounders `edits`). */
export const sb_founderEdits = {
  'Anupam Mittal': {
    clip: {
      src: '/media/mittal-band.mp4',
      poster: img('1672x941/0bd38a7a07/anupam-mittal-founder-spotlight.webp'),
      label: 'Student pitches at SSB',
    },
  },
  'Shantanu Deshpande': {
    youtube: {
      id: 'ki_0jkW-2oc',
      poster: img('1672x941/46f4d8604e/shantanu-deshpande-founder-spotlight-1.webp'),
      label: 'Masterclass at SSB',
    },
  },
  'Kiran Shah': {
    title: 'Shared his family-business scaling journey',
    photo: {
      src: img('1671x941/5fb9612690/kiran-shah_-founder-spotlight.webp'),
      alt: 'Kiran Shah speaking on stage at SSB',
    },
  },
  'Ankur Warikoo': {
    line: 'At convocation he gave the first cohort one line to carry: “Don’t get intellectually comfortable.',
    clip: {
      src: '/media/warikoo-band.mp4',
      poster: img('1671x941/f185c227c0/ankur-warikoo-graduation-spotlight-1.webp'),
      label: '',
    },
  },
};

/** Faculty: Storyblok shows one course (Siddharth Menon's) and Malthi SS's role in its words (PeopleTabsSection `edits`). */
const NO_COURSE = [
  'Malthi SS',
  'Kanishk Mehta',
  'Gaurav Dadhich',
  'Sudarshan Tapuriah',
  'Sandeep Das',
  'Narahari Hansoge',
  'Vatsal Sanghvi',
  'Abhishek Srivastava',
  'Payal Jain',
  'Rakesh Retnakaran',
  'Pranay Jindal',
  'Akash Krishnan',
  'Rishabh Ladha',
  'Shruthi Reddy',
  'Suraaj Hasija',
  'Pulkit Aneja',
  'Amardeep Singh',
  'Rahul Mohandas',
  'Dr. Bhupesh Manoharan',
  'Dr. Ray Titus',
  'Dr. Vipin Sreekumar',
  'Dr. Subhonil Ghoshal',
  'Dr. Shyam Sadasivan',
  'Dr. Subhasis Mishra',
];
export const sb_facultyEdits: Record<string, Record<string, unknown>> = Object.fromEntries(
  NO_COURSE.map((n) => [n, { course: '' }]),
);
sb_facultyEdits['Malthi SS'] = { course: '', role: 'Director of Product Paypal' };

/** The AI terms' tools as Storyblok lists them, by term. */
export const sb_aiTools: Record<number, string[]> = {
  1: ['ChatGPT', 'Claude', 'Gemini', 'Perplexity', 'NotebookLM', 'Lovable'],
  2: ['ElevenLabs', 'Vapi', 'Midjourney', 'HeyGen', 'Gemini', 'ChatGPT'],
  3: ['Zapier', 'n8n', 'Make', 'Airtable', 'Notion'],
  4: ['Relevance AI', 'CrewAI', 'Hugging Face', 'Ollama'],
  5: ['Julius AI', 'Microsoft Copilot', 'Cursor'],
  6: ['Julius AI', 'Microsoft Copilot', 'Cursor'],
  7: ['Julius AI', 'Microsoft Copilot', 'Cursor'],
};

/** Footer: Storyblok's line, actions, columns and legal line. */
export const sb_footerLine = 'PGP in Management & Technology. Applications are open for the next cohort.';
export const sb_footer = {
  cta: {
    eyebrow: '',
    title: '',
    body: '',
    note: '',
    image: { src: '', alt: '' },
    primary: { label: 'Apply now', href: APPLY },
    secondary: { label: 'Download Brochure', href: '#brochure' },
  },
  columns: [
    {
      title: 'Explore',
      links: [
        { label: 'Why SSB', href: '#pillars' },
        { label: 'Outcomes', href: '#built' },
        { label: 'Curriculum', href: '#dk-usp-title' },
      ],
    },
    {
      title: 'Next steps',
      links: [
        { label: 'Program Details', href: '#dk-usp-title' },
        { label: 'Admission Process', href: '#admissions' },
        { label: 'FAQs', href: '#faq-title' },
      ],
    },
  ],
  legal: '© 2026 InterviewBit Technologies Pvt. Ltd. The PGP awards a certificate, not a degree.',
};

/** Proven outcomes: the student cards' pictures, by the repo's file. */
const BUILT: Record<string, string> = {
  '/media/naga-chaitanya.webp': img('1800x2048/157dae9b65/slide-4_3-7.webp'),
  '/media/neosapiens-founders.webp': img('1800x2048/7472fdbd64/slide-4_3-1.webp'),
  '/deck/built/dream-kit-v4.webp': img('1800x2048/d029a621fc/slide-4_3-4.webp'),
  '/media/percevia-tushar.webp': img('1800x2048/0fa9dc3561/slide-4_3-2.webp'),
  '/media/krishna.webp': img('1800x2048/7e6af37b01/slide-4_3-3.webp'),
  '/ug/sst/sourashish.webp': img('1800x2048/6097590509/slide-4_3-5.webp'),
  '/deck/built/gredo.webp': img('800x1000/bfc8e04721/built-gredo.webp'),
  '/media/antimattr-team.webp': img('1800x2048/ed56d89237/slide-4_3-9.webp'),
  '/ug/sst/trackaroo.webp': img('1800x2048/7e0ccb3136/slide-4_3-10.webp'),
  '/ug/sst/shruti-fam.webp': img('1800x2048/3cc95a35d6/slide-4_3-12.webp'),
  '/media/pranav-bagla.webp': img('1800x2048/b961d7e249/slide-4_3-11.webp'),
  '/deck/built/chaubaraa.webp': img('800x1000/110f0f33b5/built-chaubaraa.webp'),
  '/ug/sst/varsha.webp': img('1800x2048/5afab9226e/slide-4_3-13.webp'),
  '/deck/built/onlyfeet.webp': img('1800x2048/f7167d712c/slide-4_3-14.webp'),
};
export const sb_built = swap(v4_built, BUILT);

/** Built with AI at Scaler: the six cards' pictures. */
export const sb_aiBuilt = swap(v4_aiBuilt, {
  '/ug/sst/percevia.webp': img('3840x2160/c2ca7982cd/slide-16_9-11.webp'),
  '/startups/xspecies-ai.webp': img('3840x2160/38c34b0b9c/slide-16_9-14.webp'),
  '/ug/sst/ninad.webp': img('3840x2160/2f89dc3f7f/slide-16_9-16.webp'),
  '/ug/sst/varsha.webp': img('3840x2160/71741a48f5/slide-16_9-18.webp'),
  '/media/built/gradesense-ayush.webp': img('3840x2160/c34b2cac82/slide-16_9-17.webp'),
  '/ug/sst/antardrishti.webp': img('3840x2160/ee30813858/slide-16_9-13.webp'),
});

/** Startup ecosystem: the lab startups' pictures (four square frames, Lemnisca's banner, Antimattr's team). */
const LAB: Record<string, { image?: string; banner?: string }> = {
  'Gahan AI': { image: img('1153x1153/e909dbffa7/frame-1430103775.webp') },
  Maximem: { image: img('1512x1512/d2c244b87f/frame-1430103789.webp') },
  'xSpecies AI': { image: img('1512x1512/a6a71af908/frame-1430103790.webp') },
  'Handa Uncle': { image: img('1153x1153/8416a8e5b7/frame-1430103776.webp') },
  'Lemnisca Bio Tech': { banner: img('1133x542/c6d1a85d7e/lemnisca-bio-tech.webp') },
  Antimattr: { image: img('1800x2048/ed56d89237/slide-4_3-9.webp') },
};
export const sb_labVentures = v7_labVentures.map((v) => {
  const l = LAB[v.company];
  if (!l) return v;
  return l.banner
    ? { ...v, banner: { ...v.banner!, src: l.banner } }
    : { ...v, banner: undefined, image: l.image };
});

/** Super Mentor Sessions: Storyblok's white company logos. */
const SESSION_LOGOS: Record<string, string> = {
  'Rajan Anandan': img('852x267/366dd88900/session-google-white.png', 480),
  'Jacob Singh': img('1014x267/51c57ae1bf/session-blinkit-white.png', 480),
  'Rahul Chari': img('989x267/ca45ab633a/session-phonepe-white.png', 480),
  'Yash Kumar': img('1202x267/767de6081c/session-openai-white.png', 480),
};
export const sb_sessions = superMentors.sessions.map((x) =>
  SESSION_LOGOS[x.name] ? { ...x, logo: { ...x.logo, src: SESSION_LOGOS[x.name] } } : x,
);

/** Placements: the recruiter wall's files, where Storyblok's differ from the repo's. */
export const sb_recruiterLogos: Record<string, string> = {
  Swiggy: img('899x275/d307dd65e0/swiggy-knockout.png', 320),
  Flipkart: img('572x157/6db3c9672f/flipkart-wordmark.png', 320),
  PhonePe: img('900x249/2ef6c386bd/phonepe-knockout.png', 320),
  Groww: img('598x134/0389d09e68/groww-wordmark.png', 320),
  BharatPe: img('280x48/186d7425fb/bharatpe-wordmark.png', 280),
  BigBasket: img('794x313/3f5b99f263/bigbasket-wordmark.png', 320),
};

/** Career Journey: Suhaas Sastry's company mark. */
export const sb_idamTat = { name: 'IdamTat Technologies', src: img('200x200/69b64ec55b/idam-tat.jpeg', 96) };

/** Campus: the Storyblok mosaic's six tabs (each a lead photo and four tiles) and the clubs' photos. */
const cp = (path: string, alt: string, caption = '') => ({
  media: img(path, 1400),
  alt,
  caption,
  position: '50% 50%',
});
export const sb_campus = {
  ...campusLife,
  feature: {
    ...cp('1948x1300/e6032511c9/screenshot-2026-12-07-at-2-55-19-am.webp', 'SSB students on campus'),
  },
  photos: [
    cp('1600x1067/099ca97d3d/arch.webp', 'The Scaler School of Business arch on Commencement Day'),
    cp('1600x1067/2951e4c232/gym.webp', 'The campus gym'),
    cp('1600x1067/f11d225274/building.webp', 'The SSB building in Bengaluru'),
    cp('1936x1300/53660bcc6e/screenshot-2026-12-07-at-2-56-38-am.webp', 'SSB campus'),
  ],
  galleries: [
    {
      id: 'classrooms',
      label: 'Classrooms',
      feature: cp('1954x1294/572538f403/screenshot-2026-12-07-at-2-54-36-am.webp', 'An SSB class'),
      photos: [
        cp('1600x1067/7fc9bd6c37/class-case-study.webp', 'A case study class', 'A case study class'),
        cp('1600x1067/850b3b03ac/class-group-work.webp', 'Group work in class', 'Group work in class'),
        cp('1600x1067/94e42b0591/class-discussion.webp', 'A class discussion', 'A class discussion'),
        cp('1950x1298/9eb6cd0887/screenshot-2026-12-07-at-2-56-09-am.webp', 'An SSB class'),
      ],
    },
    {
      id: 'sports',
      label: 'Sports & gym',
      feature: cp('1936x1300/53660bcc6e/screenshot-2026-12-07-at-2-56-38-am.webp', 'Sport on campus'),
      photos: [
        cp('1200x1600/e8b1a6ddf9/badminton.webp', 'The badminton tournament', 'The badminton tournament'),
        cp('1600x1067/2951e4c232/gym.webp', 'The campus gym', 'The campus gym'),
        cp('1600x1067/9b699876a4/basketball.webp', 'The basketball court', 'The basketball court'),
        cp('960x1280/9aa2f426dc/cricket-winners.webp', 'The cricket winners', 'The cricket winners'),
      ],
    },
    {
      id: 'clubs',
      label: 'Clubs',
      feature: cp('1932x1232/35d2ab8506/screenshot-2026-12-07-at-2-53-18-am.webp', 'A club session'),
      photos: [
        cp('1200x1600/587206dc5e/club-whiteboard.webp', 'Mapping a case', 'Mapping a case'),
        cp(
          '1600x1067/2b50379734/club-meolaa-session.webp',
          'A club session with Meolaa',
          'A club session with Meolaa',
        ),
        cp(
          '1600x1067/3cb2197ad8/club-guest-session.webp',
          'A club’s guest session',
          'A club’s guest session',
        ),
        cp('1200x1600/f182f862ea/club-case-table.webp', 'A club meet-up', 'A club meet-up'),
      ],
    },
    {
      id: 'fests',
      label: 'Fests & events',
      feature: cp('2436x1866/899ac72ff3/image-1755.webp', 'A fest on campus'),
      photos: [
        cp('1960x1298/f50d321705/screenshot-2026-12-07-at-2-57-18-am.webp', 'An event on campus'),
        cp('1600x1067/099ca97d3d/arch.webp', 'Commencement Day', 'Commencement Day'),
        cp('1600x1067/2674f3d9fc/navera-awards.webp', 'Prize-giving at Navera', 'Prize-giving at Navera'),
        cp('1490x1308/22546200d7/screenshot-2026-12-07-at-3-13-49-am.webp', 'An event on campus'),
      ],
    },
    {
      id: 'cultural',
      label: 'Cultural',
      feature: cp('1080x900/7aa9f2aeaf/holi-colours.webp', 'Holi on campus', 'Holi on campus'),
      photos: [
        cp('1000x1000/c34bb6b19c/frame-57.png', 'A cultural night'),
        cp('1600x1067/3f2cd9eaab/prom.webp', 'Prom night', 'Prom night'),
        cp('1600x1067/828fc203df/music-night.webp', 'A music night', 'A music night'),
        cp('1600x1067/c0aa16d9c1/navera-standup.webp', 'Stand-up at Navera', 'Stand-up at Navera'),
      ],
    },
  ],
  clubs: campusLife.clubs.map((c) => ({
    ...c,
    media:
      c.name === 'Marketing Club'
        ? img('1509x1006/c4513d9f6d/club-marketing.webp')
        : img('1200x1600/fb78a74397/club-consulting.webp'),
  })),
} as typeof campusLife;

/** Placements: the press card's photo, Storyblok's file of the founding cohort. */
export const sb_outcomes = {
  ...v7_outcomes,
  press: {
    ...v7_outcomes.press,
    photo: { src: img('1449x1086/722ab7ad6d/cohort-group.webp', 800), alt: 'The founding cohort on campus' },
  },
};

/** Faculty: Storyblok shows Amazon's and KPMG's wordmarks (no white tile) on Pulkit Aneja's and Amardeep Singh's cards. */
export const sb_facultyMarks = Object.fromEntries(
  Object.entries(v4_marks).filter(([k]) => k !== 'amazon' && k !== 'kpmg'),
);
