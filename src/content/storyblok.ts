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
import { v4_business, v4_heads, v4_trips } from './v4';
import { v7_admissions, v7_heads } from './v7';

/** Storyblok's own asset host, so the cards show the same pictures. */
const SB = 'https://ssx.storyblok.sclr.ac/ssx-assets/storyblok/f/295113574620426';
const img = (path: string, w = 960) => `${SB}/${path}/m/${w}x0/filters:quality(75)/`;

const APPLY = 'https://www.scaler.com/school-of-business/admission/';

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
  deadline: { message: 'Early bird intake closes 31 Dec 2026', shortMessage: 'Early bird closes 31 Dec', to: '2026-12-31T23:59:00+05:30', label: '31 Dec, 11:59 PM IST' },
  eyebrow: '',
  title: 'A UG Programme built for the next generation of founders & business leaders',
  line: ['Learn by building businesses', 'Taught by CXOs & founders', 'AI-proof curriculum'],
  primaryCta: { label: 'Apply now', href: APPLY },
  secondaryCta: { label: 'Download brochure', href: '#brochure' },
  secondaryIcon: 'download',
  logosLabel: 'Built by 100+ industry leaders from',
  // each brand's mark in white on the forest tile, as /v4 (public/logos/fold-white/)
  logos: deckHero.logos.map((l) => ({ ...l, src: l.src.replace('/fold/', '/fold-white/') })),
  flipLogos: deckHero.flipLogos.map((l) => ({ ...l, src: l.src.replace('/fold/', '/fold-white/') })),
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
    { title: 'Top 1% - Learn from the best in business and education', text: 'Learn from real industry leaders and professors from leading educational institutions', image: img('2880x1620/2d2a57eae8/slide-16_9-19.webp') },
    { title: '4 Real Businesses, Built by you', text: 'A MicroSaaS tool, a D2C brand, a content channel and your startup, all with real customers.', image: img('2880x1620/7eee585b87/slide-16_9-20.webp') },
    { title: '12+ Global and Pan-India Immersions', text: '2+ Global immersions in Singapore, Dubai, etc. and 10+ Indian immersions into industry and cultural experiences', image: img('2880x1620/cd1014e359/slide-16_9-21.webp') },
    { title: '4+ No-code AI Products', text: 'Build AI agents and products that real businesses use, with no coding background needed.', image: img('2880x1620/0471cbabfc/slide-16_9-22.webp') },
    { title: "2nd Year - Step into the Founder's Office Internships", text: 'Work inside companies, Founder’s office and EIR roles, in India and abroad', image: img('2880x1620/ee4a1d239e/slide-16_9-23.webp') },
    { title: '6 + Live Projects with a dedicated Family Business Track', text: 'Hands-on problem-solving for leading brands like Mokobara, Ajio, Practo or your family’s business', image: img('2880x1620/db57b5947a/slide-16_9-24.webp') },
  ],
};

export const sb_founders = {
  head: { eyebrow: 'Founders on campus', title: 'India’s best-known founders, in our classrooms.', sub: 'They hear pitches, offer to back the best.' },
  order: ['Anupam Mittal', 'Ashneer Grover', 'Shantanu Deshpande', 'Kiran Shah', 'Ankur Warikoo'],
  feature: {
    name: 'Ashneer Grover',
    title: 'Stress-tested our student startups',
    line: "On Scaler's campus he told students where to put their time and energy, starting with a clear objective.",
    youtube: { id: 'axb6kdgvFAg', poster: img('3840x2160/11316919f4/slide-16_9-7.png'), label: 'At Scaler Campus' },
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
  immersions: { eyebrow: '', title: 'Immersions beyond the classroom.|Factory floors, farms and a creative agency.', sub: '' },
  global: { eyebrow: 'Global immersion', title: 'A week abroad, twice.', titleTail: 'Years 2 and 3.', sub: 'Seven days of AI, industry and culture, ending in a live pitch to a jury.' },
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
  campus: { ...v7_heads.campus, eyebrow: 'Campus', sub: 'Live, learn and grow alongside future founders and leaders.' },
};

/** 01 Build 4 real businesses: Storyblok's pictures and ventures. */
const BIZ: Record<string, { image: string; proof: string[] }> = {
  'D2C Brand': {
    image: img('1280x720/93a9901632/r8ub6z5b4ig-hd.webp'),
    proof: ['Dream Kit · ₹2 Cr: a STEAM toy brand used by 12,000+ students', 'Gredo · ₹1 Cr+ ARR: a protein brand live on Zomato and Swiggy'],
  },
  'Hustle Venture': {
    image: img('1280x720/e25c42b4ea/hustle.jpg'),
    proof: ['Antimattr · Y Combinator: Voice-first hardware, backed by WTFund', 'NeoSapiens · Shark Tank India: An AI-native wearable, funded by the Sharks'],
  },
  'Content Channel': {
    image: img('1672x941/b0dfa77916/image.webp'),
    proof: ['Tanisha Singhal · 12.6M views: Tech events and resources, 13 brand deals', 'Shubham Singh · 11.2M views: Bollywood × Business'],
  },
  'MicroSaaS Tool': {
    image: img('1672x941/0fd22ca9da/image-1.webp'),
    proof: ['Trackaroo · ₹50L revenue: A Dealership platform used by Tata and Ather', 'Ather Labs · ₹2L+ MRR: A Fintech startup built by Advith and Arsh'],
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
    return { ...c, image: s.image, video: undefined, position: '50% 50%', proof: { tag: 'Built by Scaler students', text: s.proof } };
  }),
};
export const sb_backing = {
  title: 'Backed at every step.',
  items: [
    { title: '₹5Cr startup fund', text: 'Committed to student ventures, from the D2C Startup Challenge to the Hustle Program.', image: img('800x461/2de517c1ae/d2c-bazaar-800.webp') },
    { title: 'VC Demo Days', text: 'Pitch to Peak XV, Tiger Global, Y Combinator, Entrepreneur First, Campus Fund and Mela Ventures.', image: img('800x463/5394263c4d/why-story-mittal-800.webp') },
    { title: 'Shared Innovation Lab', text: '10+ startups incubated, ₹10Cr+ in revenue and $1B+ in valuations, on campus.', image: img('800x482/c9bdbad3fc/lab-space-800.webp') },
    { title: '1:1 mentorship', text: 'From leaders at BCG, McKinsey, Paytm, Blinkit, Google, Zomato, Flipkart and Bain.', image: img('800x482/cdc1417a97/lab-mentor-800.webp') },
  ],
};

/** 02 Go on industry immersions: the five trips, in Storyblok's order and words. */
const trip = (name: string) => v4_trips.find((t) => t.name === name || t.place === name);
const TRIPS = [
  { key: 'Britannia', name: 'Inside a biscuit factory', description: 'Walk Britannia’s production lines and see how one of India’s largest food brands plans, makes and ships at scale.', image: img('1200x675/e6c81a7219/immersion-britannia.webp'), logo: img('341x120/0715388de7/logo-britannia.webp', 224), alt: 'Britannia' },
  { key: 'Swiggy Instamart', name: 'Swiggy Instamart', description: 'Watch a 10-minute order get picked, packed and dispatched from a dark store.', image: img('1200x800/15f2d6650b/image-2.webp'), logo: img('2048x663/f0ad79a00f/swiggy-white-logo.png', 224), alt: 'Swiggy Instamart' },
  { key: 'Akshayakalpa', name: 'Akshayakalpa', description: 'Follow organic milk from farm to fridge, and see how a farmer-first dairy built its brand.', image: img('1200x600/397f054b69/immersion-akshayakalpa.webp'), logo: img('487x160/d74ff1034c/image-4.webp', 224), alt: 'Akshayakalpa' },
  { key: 'Chickpet', name: 'Chickpet & SP Road, Bengaluru', description: 'Shadow a shopkeeper and see how India’s wholesale markets price, sell and give credit.', image: img('1200x675/e6c81a7219/immersion-britannia.webp'), logo: undefined, alt: '' },
  { key: 'Organic Mandya', name: 'From field to shelf', description: 'Walk the fields with Organic Mandya’s farmers and see how organic produce gets from Mandya’s farms to city shelves.', image: img('1200x600/4655c2fc67/immersion-organic-mandya.webp'), logo: img('311x200/ee5fa2ba49/logo-organic-mandya.webp', 224), alt: 'Organic Mandya' },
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
export const sb_global = {
  ...ugC_global,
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
};
export const sb_aiTerms = { ...v4_heads.aiTerms, eyebrow: '', title: 'Six terms, then Year 4: 500+ hours of applied AI.', lede: '' };

/** 05 Internships: Storyblok's header and three figures. */
export const sb_internHead = {
  eyebrow: '',
  title: 'Internships in Founder’s office roles',
  sub: 'Work inside companies, Founder’s office and EIR roles, in India and abroad.',
};
export const sb_internStats = [
  { eyebrow: '', figure: ['', '96', '%'], label: 'Secured internships by 2nd year', caption: 'Secured internships by 2nd year' },
  { eyebrow: '', figure: ['₹', '2L', '/mon'], label: 'Highest monthly stipend', caption: 'Highest monthly stipend' },
  { eyebrow: '', figure: ['', '12', ''], label: 'Global internships, from Bali to New York', caption: 'Global internships, from Bali to New York' },
] as typeof deckInternshipStats;
export const sb_internPeople = {
  ...ugC_intern.people,
  items: [
    { tag: '', title: 'Krishna', text: 'Selected for Apple Academy in his 2nd year (SST)', photo: 'https://ssx.storyblok.sclr.ac/ssx-assets/storyblok/f/295113574620426/3840x2160/6f6bb67a1b/slide-16_9-12.webp/m/960x0/filters:quality(75)/', position: '50% 50%' },
    { tag: '', title: 'Sourashish Sarkar', text: 'Interning in Singapore at ₹2L/month (SST)', photo: 'https://ssx.storyblok.sclr.ac/ssx-assets/storyblok/f/295113574620426/3840x2160/38c34b0b9c/slide-16_9-14.webp/m/960x0/filters:quality(75)/', position: '50% 50%' },
    { tag: '', title: 'Aashish US', text: 'Founder to Brand Marketing (SSB)', photo: 'https://ssx.storyblok.sclr.ac/ssx-assets/storyblok/f/295113574620426/3840x2160/2f89dc3f7f/slide-16_9-16.webp/m/960x0/filters:quality(75)/', position: '50% 50%' },
    { tag: '', title: 'Shruti Verma', text: 'PM intern on products used by 2 crore+ people (SST)', photo: 'https://ssx.storyblok.sclr.ac/ssx-assets/storyblok/f/295113574620426/3840x2160/c34b2cac82/slide-16_9-17.webp/m/960x0/filters:quality(75)/', position: '50% 50%' },
    { tag: '', title: 'Sarosha Pais', text: 'Moved from HR into Partnerships (SSB)', photo: 'https://ssx.storyblok.sclr.ac/ssx-assets/storyblok/f/295113574620426/3840x2160/ee30813858/slide-16_9-13.webp/m/960x0/filters:quality(75)/', position: '50% 50%' },
    { tag: '', title: 'Akarsh Sharma', text: 'Data Analyst at Uber to Founder’s Office (SSB)', photo: 'https://ssx.storyblok.sclr.ac/ssx-assets/storyblok/f/295113574620426/3840x2160/ee30813858/slide-16_9-13.webp/m/960x0/filters:quality(75)/', position: '50% 50%' },
    { tag: '', title: 'Om', text: 'Cracked 2 internships in his 2nd year (SST)', photo: 'https://ssx.storyblok.sclr.ac/ssx-assets/storyblok/f/295113574620426/3840x2160/ee30813858/slide-16_9-13.webp/m/960x0/filters:quality(75)/', position: '50% 50%' },
    { tag: '', title: 'Yukthi N Hanji', text: 'Data Management to Investment Banking (SSB)', photo: 'https://ssx.storyblok.sclr.ac/ssx-assets/storyblok/f/295113574620426/3840x2160/ee30813858/slide-16_9-13.webp/m/960x0/filters:quality(75)/', position: '50% 50%' },
    { tag: '', title: 'Chandana Mendan', text: 'Software Engineer to Associate Product Manager (SSB)', photo: 'https://ssx.storyblok.sclr.ac/ssx-assets/storyblok/f/295113574620426/3840x2160/ee30813858/slide-16_9-13.webp/m/960x0/filters:quality(75)/', position: '50% 50%' },
  ],
} as typeof ugC_intern.people;

/** Admissions: the PGP's block (title, fast track, advisor) with the UG eligibility and six steps. */
export const sb_admissions = {
  ...v7_admissions,
  eyebrow: admissionsV4.eyebrow,
  title: admissionsV4.title,
  titleTail: admissionsV4.titleTail,
  lede: admissionsV4.lede,
  eligibility:
    'Currently in Class XII or passed Class XII in 2027, with a minimum of 60% from a recognised board (CBSE, ISC, state boards, IB, IGCSE or equivalent). Open to all streams.',
  apply: { label: 'Apply now', href: APPLY },
  advisor: admissionsV4.advisor,
  steps: ['Information Session', 'Scholarship & Aptitude Test', 'Application Online', 'Pay Application Fee', 'Interview Rounds', 'Offer & Acceptance'],
  fastTrack: admissionsV4.fastTrack,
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
  'Anupam Mittal': { clip: { src: '/media/mittal-band.mp4', poster: 'https://ssx.storyblok.sclr.ac/ssx-assets/storyblok/f/295113574620426/3840x2160/f2e06f109e/slide-16_9-9.png/m/960x0/filters:quality(75)/', label: 'Student pitches at SSB' } },
  'Kiran Shah': { title: 'Shared his family-business scaling journey', photo: { src: 'https://ssx.storyblok.sclr.ac/ssx-assets/storyblok/f/295113574620426/3840x2160/0678d503a2/slide-16_9-10.png/m/960x0/filters:quality(75)/', alt: 'Kiran Shah speaking on stage at SSB' } },
  'Ankur Warikoo': {
    line: 'At convocation he gave the first cohort one line to carry: “Don’t get intellectually comfortable.',
    clip: { src: '/media/warikoo-band.mp4', poster: 'https://ssx.storyblok.sclr.ac/ssx-assets/storyblok/f/295113574620426/3840x2160/be3b33535f/slide-16_9-8.png/m/960x0/filters:quality(75)/', label: '' },
  },
};

/** Faculty: Storyblok shows one course (Siddharth Menon's) and Malthi SS's role in its words (PeopleTabsSection `edits`). */
const NO_COURSE = ['Malthi SS', 'Kanishk Mehta', 'Gaurav Dadhich', 'Sudarshan Tapuriah', 'Sandeep Das', 'Narahari Hansoge', 'Vatsal Sanghvi', 'Abhishek Srivastava', 'Payal Jain', 'Rakesh Retnakaran', 'Pranay Jindal', 'Akash Krishnan', 'Rishabh Ladha', 'Shruthi Reddy', 'Suraaj Hasija', 'Pulkit Aneja', 'Amardeep Singh', 'Rahul Mohandas', 'Dr. Bhupesh Manoharan', 'Dr. Ray Titus', 'Dr. Vipin Sreekumar', 'Dr. Subhonil Ghoshal', 'Dr. Shyam Sadasivan', 'Dr. Subhasis Mishra'];
export const sb_facultyEdits: Record<string, Record<string, unknown>> = Object.fromEntries(NO_COURSE.map((n) => [n, { course: '' }]));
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
  cta: { eyebrow: '', title: '', body: '', note: '', image: { src: '', alt: '' }, primary: { label: 'Apply now', href: APPLY }, secondary: { label: 'Download Brochure', href: '#brochure' } },
  columns: [
    { title: 'Explore', links: [{ label: 'Why SSB', href: '#noticed' }, { label: 'Outcomes', href: '#built' }, { label: 'Curriculum', href: '#dk-usp-title' }] },
    { title: 'Next steps', links: [{ label: 'Program Details', href: '#dk-usp-title' }, { label: 'Admission Process', href: '#admissions' }, { label: 'FAQs', href: '#faq-title' }] },
  ],
  legal: '© 2026 InterviewBit Technologies Pvt. Ltd. The PGP awards a certificate, not a degree.',
};
