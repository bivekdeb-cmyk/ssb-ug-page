/**
 * V4's own content (/v4, src/app/v4/page.tsx): V1's objects (content/ug.ts) spread, with the fields V4
 * changes overridden. No new copy here: only media and presentation. Never edit ug.ts or deck.ts for V4
 * (V1 reads them).
 */
import { deckOutcomes, deckStartups } from './deck';
import { placements } from './placements';
import { ugC_business } from './ug';
import { v3Glance } from './v3/glance';
import { v3Careers } from './v3/careers';
import { img, V3_HREF } from './v3/types';

/**
 * Pillar 1, "Build 4 real businesses" (2026-11-29, the user's ask): the four business cards carry the
 * pillars' engraved illustrations in place of the ventures' photos, cut out of their black ground
 * (public/pillars/cut/, transparent; v4-b.css sets them on the brand green). The pillars section itself keeps
 * the originals on black. One per card,
 * none twice:
 *   MicroSaaS tool  → ai-products   (software blocks wired to a laptop's workflow: a tool you build and sell)
 *   D2C brand       → live-projects (the shopfront, the sales chart on the laptop: a brand selling to people)
 *   Content channel → businesses    (its play-button block: the only art with video in it)
 *   Your startup    → faculty       (the investor's handshake, the coins, the towers: a company getting backed)
 * The cards' order and copy are V1's; the media is shown whole (v4-b.css).
 */
const ART = [
  '/pillars/cut/ai-products.webp',
  '/pillars/cut/live-projects.webp',
  '/pillars/cut/businesses.webp',
  '/pillars/cut/faculty.webp',
];

/** Real pictures on three of the four cards (2026-11-30, the user's ask), each 16:9 so it fills the card's
 *  panel: MicroSaaS, Trackaroo's Pratyush beside Ather Labs' founders; Content channel, Tanisha Singhal beside
 *  Shubham Singh (collages from the repo's own photos, public/media/biz-*.webp); Your own startup,
 *  NeoSapien's Shark Tank video on SST's channel (its thumbnail, playing from 1:52, the user's link). The
 *  D2C brand: SSB's video of students selling prebiotic cans on Bangalore's streets, playable. */
const PHOTOS: Record<number, { image: string; video?: { id: string; title: string; start?: number } }> = {
  0: { image: '/media/biz-microsaas.webp' },
  // the D2C brand: SSB's own video of its students selling 300+ prebiotic cans on Bangalore's streets (the
  // user's link), its thumbnail as the picture
  1: {
    image: '/media/biz-d2c.webp',
    video: { id: 'TLz_2oQqNGg', title: 'MBA students sell 300+ prebiotic cans on Bangalore streets' },
  },
  2: { image: '/media/biz-content.webp?v=2' }, // closer, less headroom (2026-11-30)
  3: {
    image: '/media/biz-neosapiens.webp',
    video: {
      id: 'gJtS3b5gCuk',
      title: 'NeoSapien got backed on Shark Tank, built at SST’s Innovation Lab',
      start: 112,
    },
  },
};
export const v4_business = {
  ...ugC_business,
  cards: ugC_business.cards.map((c, i) => ({
    ...c,
    image: PHOTOS[i]?.image ?? ART[i] ?? c.image,
    position: '50% 50%',
    ...(PHOTOS[i]?.video ? { video: PHOTOS[i].video } : {}),
  })),
};

/**
 * The faculty cards' extra company marks (2026-11-29, the user's ask: every card's logo in one style). V1
 * shows Amazon and KPMG as a wordmark on a white tile because brand-marks.ts has no mark for them; these are
 * cut from the repo's own wordmark files (Amazon's smile-arrow; KPMG's boxed wordmark), on the white box
 * the other marks use. Read through ExtraMarksProvider, on /v4 only.
 */
export const v4_marks = {
  amazon: { src: '/logos/marks/fc-amazon.png', bg: '#FFFFFF' },
  kpmg: { src: '/logos/marks/fc-kpmg.png', bg: '#FFFFFF' },
} as const;

/**
 * The facts under the hero (2026-11-29, the user's asks): /v3's three, then the hiring partners, worded as
 * /v3's proof bar has them (content/v3/glance.ts). An "Industry Led Innovation Lab" fact was tried here first
 * and dropped.
 */
export const v4_glanceFacts = [...v3Glance.facts, v3Glance.proof.find((f) => f.value === '1,200+')!] as const;

/**
 * The careers band's bento (CareersBento, 2026-11-29, the user's reference: scaler.com's SST bento, in V4's
 * forest). Four cards: the wide card the founding PGP cohort's three outcomes (placements.stats: 3.2x hike,
 * 87% switched, 55%+ in digital & AI-first roles) beside its photo, two figure cards (the ₹44 LPA PPO and SSB's top-10% ₹30.7L CTC), and the
 * tall card SST UG's group photo over its 96.3% internship rate (2026-11-30; it was SSB PGP's 100%).
 * Cut from DeckOutcomes' seven: ₹20.4L (an average, weaker than the ₹44 LPA beside it), ₹2L/month (the
 * design review, 2026-11-29: the outcomes card just above says it, and the internship pillar again), 12+
 * global internships (the immersions and the internship pillar say it), 1,200+ hiring partners (the glance
 * under the hero and the logo ticker's line). NeoSapiens (Shark Tank) isn't here: its photo and claim are on
 * the outcomes cards just above and in the Innovation Lab.
 */
const careerFig = (value: string) => {
  const f = deckOutcomes.figures.find((x) => x.value === value)!;
  return { value: f.value, label: f.label, tag: f.note };
};
export const v4_careers = {
  eyebrow: deckOutcomes.eyebrow,
  // the deck's title split (2026-11-29, the user's ask: the header ran too long): its lead as the serif
  // title, its tail as the line under it
  title: 'Offers before you graduate.', // v4_heads' copy pass (2026-11-29); was the deck's title
  lead: 'Internships from your first year.',
  /** The wide card (2026-11-29, the user's ask: SSB's own stats, as V1's SSB PGP placement banner had them,
   *  not a news headline): the founding cohort's three outcomes from placements.stats, beside its photo. */
  cohort: {
    tag: deckOutcomes.press.kicker ?? 'SSB PGP',
    source: placements.description,
    // 3.2×, then the top earners' CTCs across both cohorts (2026-11-30, the user's figures and order)
    stats: [
      { value: '3.2×', label: placements.stats.find((x) => x.value === '3.2×')!.label },
      { value: '₹30.7L', label: 'Top 10% average CTC, cohorts 1 & 2' },
      { value: '₹26L', label: 'Top 25% average CTC, cohorts 1 & 2' },
    ],
    image: { ...v3Careers.cohort.image, position: '50% 45%' },
    // back under the stats (2026-11-29, the user's ask). PLACEHOLDER href: the report isn't online yet
    // (home.ts uses the same anchor for its "Download Placement Report")
    cta: { label: placements.reportLabel ?? 'Download placement report', href: '#placement-report' },
  },
  // each card's line a full two lines (2026-11-29, the user's ask: "add copy from the boxes we removed", not
  // a short line forced to wrap), every figure from the repo's own content and kept to its own programme:
  // the ₹44 LPA card takes the removed SST average (deckOutcomes' ₹20.4L); the ₹30.7L card SSB's
  // top-quartile figure (placements.stats: "Top quartile: ₹25.7L"); the 100% card the removed hiring
  // partners' reach (deckOutcomes' 1,200+: "from startups to MNCs")
  figures: [
    {
      ...careerFig('₹44 LPA'),
      label: 'Pre-placement offer to an undergraduate; the first batch averaged ₹20.4L',
    },
    // the ₹30.7L moved into the wide card's stats (2026-11-30); this card now counts the hiring partners
    // (the user's figure)
    { tag: 'SSB PGP', value: '500+', label: 'Hiring partners across SSB PGP cohorts 1 & 2' },
  ],
  // SST UG's internships in place of SSB PGP's 100% (2026-11-30, the user's ask and copy): the internship
  // rate, with the user's line, over SST UG's own group photo on the campus steps (1400 × 1347)
  tall: {
    tag: 'SST UG',
    // the 12 global internships in place of the 96.3% internship rate (2026-11-30, the user's copy)
    // shorter (2026-11-30, the user's ask): the count as the heading, one line under it, no dash
    value: '12 global internships',
    label: 'From Apple Developer Academy, Bali to ₹2L/month internships in Singapore.',
    // a tertiary action and who audited the figures (2026-11-30, the user's ask and words). PLACEHOLDER href:
    // SST's placement report link to come
    cta: { label: 'Download report', href: '#sst-placement-report' }, // short: one line at every width (the user's ask)
    note: 'Audited by B2K Analytics',
    image: img(
      '/media/sst-ug-first-batch.webp',
      'SST UG students together on the campus steps',
      1400,
      1347,
      '50% 8%', // the group sits lower in the card (the user's ask), the CSS zooms it 15%
    ),
  },
};

/**
 * The careers band's logo ticker (LogoTicker, 2026-11-29, the user's reference): its eyebrow is the band's
 * own hiring-partners figure (deckOutcomes), figure and line as one caps line.
 */
const partners = deckOutcomes.figures.find((f) => f.value === '1,200+')!;
export const v4_tickerEyebrow = `${partners.value} ${partners.label}`;

/**
 * The ticker's logos: V1's recruiter network (placements.logos, what PeersFlip shows in DeckOutcomes), plus
 * the files public/logos has for three more of the recruiters list (Peak XV, Practo, The Whole Truth).
 * Swiggy, Flipkart, PhonePe and Groww use their mono/ cuts (their icons keep their glyphs once the
 * mark is set in one colour). Left out: Landmark Group (its file is a filled box), HealthifyMe (its icon
 * fills to a blob), The Times Group (a crest whose lettering is unreadable at this size), and the
 * recruiters whose only file is a square app icon (Avendus, Emergent, Scapia, Wakefit, Ninjacart).
 * `width`/`height`: the file's intrinsic size; `ink`: where its ink sits, [left, top, right, bottom], measured
 * from its alpha (> 40, sharp); `weight`: set by eye on the band, so every mark reads at one size
 * (V3Logos' inkStyle).
 */
export type V4TickerLogo = {
  name: string;
  src: string;
  width: number;
  height: number;
  ink: readonly [number, number, number, number];
  weight?: number;
};
export const v4_tickerLogos: readonly V4TickerLogo[] = [
  { name: 'Amazon', src: '/logos/amazon.svg', width: 614, height: 194, ink: [0.009, 0.032, 0.991, 0.968] },
  {
    name: 'Goldman Sachs',
    src: '/logos/goldman-sachs.svg',
    width: 87,
    height: 37,
    ink: [0.004, 0.008, 0.996, 0.992],
  },
  { name: 'EY', src: '/logos/ey.svg', width: 69, height: 69, ink: [0.001, 0, 1, 1], weight: 0.85 },
  {
    name: 'Nomura',
    src: '/logos/nomura.svg',
    width: 29,
    height: 5,
    ink: [0.004, 0.023, 0.996, 0.978],
    weight: 0.85,
  },
  {
    name: 'Samsung',
    src: '/logos/samsung.svg',
    width: 7108,
    height: 1136,
    ink: [0.004, 0.025, 0.996, 0.975],
    weight: 0.85,
  },
  { name: 'Uber', src: '/logos/uber.svg', width: 927, height: 322, ink: [0, 0, 1, 1], weight: 0.85 },
  {
    name: 'Razorpay',
    src: '/logos/razorpay.svg',
    width: 1933,
    height: 438,
    ink: [0.01, 0.043, 0.99, 0.957],
    weight: 0.95,
  },
  {
    name: 'Swiggy',
    src: '/logos/mono/swiggy.svg',
    width: 160,
    height: 49,
    ink: [0.003, 0.018, 0.995, 1],
    weight: 1.05,
  },
  {
    name: 'Zomato',
    src: '/logos/zomato.svg',
    width: 2550,
    height: 579,
    ink: [0.01, 0.043, 0.99, 0.957],
    weight: 0.85,
  },
  {
    name: 'Flipkart',
    src: '/logos/mono/flipkart.svg',
    width: 13,
    height: 4,
    ink: [0.007, 0.03, 0.992, 0.975],
    weight: 0.9,
  },
  {
    name: 'Blinkit',
    src: '/logos/blinkit.svg',
    width: 2953,
    height: 822,
    ink: [0.01, 0.035, 0.99, 0.965],
    weight: 0.8,
  },
  {
    name: 'PhonePe',
    src: '/logos/mono/phonepe.svg',
    width: 222,
    height: 62,
    ink: [0.005, 0.015, 0.995, 0.985],
  },
  { name: 'Myntra', src: '/logos/myntra.svg', width: 131, height: 41, ink: [0, 0, 0.996, 1], weight: 0.95 },
  {
    name: 'Urban Company',
    src: '/logos/urban-company.svg',
    width: 2016,
    height: 579,
    ink: [0.004, 0.013, 0.996, 0.987],
    weight: 1.1,
  },
  {
    name: 'Groww',
    src: '/logos/mono/groww.png',
    width: 455,
    height: 99,
    ink: [0.005, 0.02, 1, 0.982],
    weight: 0.85,
  },
  { name: 'BharatPe', src: '/logos/bharatpe.png', width: 280, height: 48, ink: [0, 0, 1, 1], weight: 0.85 },
  {
    name: 'Lenskart',
    src: '/logos/lenskart.svg',
    width: 161,
    height: 23,
    ink: [0.004, 0.026, 0.996, 0.974],
    weight: 0.85,
  },
  {
    name: 'Zepto',
    src: '/logos/zepto.svg',
    width: 91,
    height: 30,
    ink: [0.004, 0.012, 0.996, 0.988],
    weight: 0.84,
  },
  {
    name: 'ArcelorMittal',
    src: '/logos/arcelormittal.svg',
    width: 572,
    height: 238,
    ink: [0.004, 0.01, 0.996, 0.99],
    weight: 1.15,
  },
  {
    name: 'Pine Labs',
    src: '/logos/pine-labs.svg',
    width: 1163,
    height: 302,
    ink: [0.004, 0.015, 0.996, 0.985],
    weight: 0.95,
  },
  {
    name: 'BigBasket',
    src: '/logos/bigbasket.svg',
    width: 91,
    height: 34,
    ink: [0.005, 0.012, 0.995, 0.988],
    weight: 1.1,
  },
  { name: 'OYO', src: '/logos/oyo.png', width: 1167, height: 404, ink: [0, 0, 1, 1], weight: 0.72 },
  { name: 'Zendesk', src: '/logos/zendesk.svg', width: 366, height: 262, ink: [0.003, 0.005, 0.997, 0.997] },
  { name: 'Vedantu', src: '/logos/vedantu.png', width: 1074, height: 395, ink: [0, 0, 1, 1], weight: 1.05 },
  { name: 'Aviva', src: '/logos/aviva.svg', width: 894, height: 626, ink: [0.005, 0.006, 0.995, 0.994] },
  {
    name: 'CK Birla Group',
    src: '/logos/ck-birla-group.svg',
    width: 2222,
    height: 315,
    ink: [0.004, 0.028, 0.996, 0.972],
    weight: 0.95,
  },
  {
    name: 'FNP',
    src: '/logos/fnp.svg',
    width: 115,
    height: 37,
    ink: [0.004, 0.012, 0.996, 0.988],
    weight: 0.95,
  },
  { name: 'ONDC', src: '/logos/ondc.svg', width: 750, height: 300, ink: [0.004, 0.01, 0.996, 0.99] },
  {
    name: 'Peak XV',
    src: '/logos/peakxv.svg',
    width: 481,
    height: 101,
    ink: [0.008, 0.033, 0.991, 0.965],
    weight: 0.88,
  },
  {
    name: 'Practo',
    src: '/logos/live/practo.svg',
    width: 100,
    height: 23,
    ink: [0, 0.01, 1, 0.997],
    weight: 0.88,
  },
  {
    name: 'The Whole Truth',
    src: '/logos/marks/wholetruth.svg',
    width: 616,
    height: 333,
    ink: [0.001, 0.002, 0.999, 1],
    weight: 0.95,
  },
];

/**
 * V4's section headers (2026-11-29, the user's ask: "the header copy is getting too big … only the header copy,
 * not the cards"): eyebrow, title and the one line under it, rewritten shorter by a copy pass. Rules: a title
 * of 9 words at most, a line of 12 at most, no fact that isn't already in the section, no two sections with
 * the same eyebrow. Each section takes its header through an optional prop that defaults to V1's, so `/` keeps
 * its own copy. Titles use "Lead.|Tail.".
 */
export const v4_heads = {
  // the hero keeps its headline (2026-11-29, the user's call)
  // a line under the title (2026-11-30, the user's ask): the copy deck's own third headline option
  vision: {
    eyebrow: 'Launch film',
    title: 'The vision behind the programme.',
    sub: 'A UG Programme for future founders & business leaders, built on real-world exposure.',
  },
  /** the founders band (Anupam Mittal, Shantanu Deshpande, Kiran Shah, Ankur Warikoo): the SSB main page's
   *  header, not "World-class faculty" (the Faculty section comes further down). "Offer to back": Mittal's
   *  ₹50L was an offer. */
  founders: {
    eyebrow: 'Founders on campus',
    title: 'India’s best-known founders, in our classrooms.',
    sub: 'They hear pitches, offer to back the best and see graduates off.',
  },
  built: {
    eyebrow: 'Proven outcomes',
    title: 'What Scaler students did before 20.',
    titleTail: 'Not just theory.',
  },
  // the pillars keep the copy deck's own header (2026-11-30, the user's call): "Pillars of the programme" over
  // the three career pathways, two lines
  pillars: {
    title: 'Pillars of the programme',
    lead: 'Graduate with 3 career pathways — scale your startup, grow your family business, or get placed at a top startup/MNC',
  },
  faculty: {
    eyebrow: 'Faculty',
    title: 'Taught by your future recruiters.',
    sub: 'Operators and leaders from BCG, McKinsey, Razorpay, Zomato and PayPal.',
  },
  /** one header over both tabs (investors, mentors) */
  mentors: {
    eyebrow: 'Investors & mentors',
    title: 'Investors and founders who mentor you.',
    sub: 'From Zomato, Flipkart, Paytm and CRED to Sequoia and Peak XV.',
  },
  lab: {
    eyebrow: 'Scaler Innovation Lab',
    title: 'Startups, 10 steps from your classroom.',
    line: 'Network with founders, land internships and work on real startup projects.',
  },
  usps: {
    eyebrow: 'Curriculum',
    title: 'Learn by doing.|Five ways, four years.',
    sub: 'Immersions, businesses, AI products, live projects, and internships from Year 1.',
  },
  immersions: {
    eyebrow: 'Immersions',
    title: 'Leave the classroom.|One immersion every term.',
    sub: 'Step onto factory floors, into dark stores and inside global HQs.',
  },
  global: { eyebrow: 'Global immersions', title: 'A week abroad, twice.', titleTail: 'Years 2 and 3.' },
  business: {
    eyebrow: 'Real businesses',
    title: 'Real customers, real revenue.|Four times over.',
    sub: 'Backed by a ₹5 Cr venture fund and VC Demo Days.',
  },
  ai: {
    eyebrow: 'AI for business',
    title: 'No coding background needed.|Learn AI by shipping it.',
    sub: 'Build in Scaler Innovation Lab, with mentors from OpenAI, Meta and Google.',
  },
  aiTerms: {
    eyebrow: 'Term by term',
    title: 'From no-code to voice AI.',
    titleAccent: '',
    lede: 'Six terms, then Year 4: 500+ hours of applied AI.',
  },
  live: {
    eyebrow: 'Live projects',
    title: 'Solve live business problems.|For companies you know.',
    sub: 'Defend your recommendations to the people who run them.',
  },
  internship: { eyebrow: 'Work experience', sub: 'Real companies, in India and abroad.' },
  campus: {
    eyebrow: 'Campus life',
    title: 'A fully residential campus.|In Bengaluru.',
    sub: 'Classrooms, sports, clubs and fests. Shared with SST.',
  },
  sessions: {
    eyebrow: 'Super Mentor Sessions',
    title: 'Leaders from Google, Blinkit, PhonePe and OpenAI.',
    sub: 'Watch their sessions with Scaler students.',
  },
  stories: {
    eyebrow: 'Student voices',
    title: 'Scaler students, in their own words.',
    sub: 'From CA to private equity, from intern to Founder’s Office.',
  },
  admissions: {
    title: 'Five steps to your offer.',
    titleTail: 'Only 100 seats.',
    lede: 'Any stream, with at least 60% in Class XII.',
  },
  faq: { title: 'Questions, answered.|For students and parents.', sub: '' },
  close: { eyebrow: 'Early waitlist open', line: 'Build four real businesses before you graduate.' },
};

/** The announcement bar (2026-11-30, the user's ask): the early bird's deadline, the same line the hero
 *  carries under its actions; the countdown runs to the day's end, IST. */
export const v4_deadline = {
  message: 'Early bird intake closes 31 Dec 2026',
  shortMessage: 'Early bird closes 31 Dec',
  to: '2026-12-31T23:59:00+05:30',
  label: '31 Dec, 11:59 PM IST',
};

/** The founders band's first card (2026-11-30, the user's ask): Ashneer Grover with his Short for Scaler
 *  (youtube.com/shorts/axb6kdgvFAg, "Ashneer Grover's Advices Students | Scaler School Of Technology", on the
 *  SST channel). The copy is built on the video: an interviewer asks him where students should put their
 *  time and energy. Poster and avatar are frames from the Short (public/media/ashneer-short.webp,
 *  ashneer-dp.jpg), in place of the old book-fair still. */
export const v4_founderFeature = {
  name: 'Ashneer Grover',
  title: 'Advice for Scaler students',
  line: 'On Scaler’s campus he told students where to put their time and energy, starting with a clear objective.',
  youtube: {
    id: 'axb6kdgvFAg',
    poster: '/media/ashneer-short.webp?v=2',
    label: 'At Scaler School of Technology',
  },
};

/** The founders' round portraits on /v4 (2026-11-30, the user's ask: better pictures, each head in the
 *  middle of its circle), 256px squares cut from Scaler's own pictures of each visit:
 *  - Ashneer Grover: his Short at Scaler School of Technology (youtube.com/shorts/axb6kdgvFAg)
 *  - Anupam Mittal: SSB's "Anupam Mittal Roasts Student Startups" (youtube.com/watch?v=OQJZydmf7NI), its thumbnail
 *  - Shantanu Deshpande, Kiran Shah: the team's stills of their SSB sessions (shantanu-card.webp, kiran-card.webp)
 *  - Ankur Warikoo: SSB's "The ₹100 Crore Content Playbook" (youtube.com/watch?v=DkPJJC-b9Q4), its thumbnail */
export const v4_founderAvatars = {
  'Ashneer Grover': '/media/ashneer-dp.jpg',
  'Anupam Mittal': '/media/mittal-dp.jpg',
  'Shantanu Deshpande': '/media/shantanu-dp.jpg',
  'Kiran Shah': '/media/kiran-dp.jpg',
  'Ankur Warikoo': '/media/warikoo-dp.jpg',
};

/** The outcomes row (#built) on /v4: the deck's stories with two photos of the people themselves (2026-11-30,
 *  the user's photos): Naga Chaitanya's portrait in place of the Golden Gate stand-in, and NeoSapiens' two
 *  founders wearing the pendant in place of the product shot. `focus` keeps the faces in each crop. */
const v4Photos: Record<
  string,
  { image: { src: string; alt: string; width: number; height: number }; focus: [number, number] }
> = {
  '/media/san-francisco-golden-gate-1280.webp': {
    image: { src: '/media/naga-chaitanya.webp', alt: 'Naga Chaitanya', width: 1000, height: 1000 },
    focus: [0.5, 0.42],
  },
  // the team's own looser shot (2026-11-30, the user's photo): room above both founders, the kit in hand
  '/deck/built/dream-kit.webp': {
    image: {
      src: '/deck/built/dream-kit-v4.webp',
      alt: 'Dream Kit’s founders showing Anupam Mittal their Boombox Speaker kit at SSB',
      width: 900,
      height: 1262,
    },
    focus: [0.5, 0.45],
  },
  // Antimattr's own wordmark (2026-11-30, the user's file) in place of the earbuds stand-in, on its black,
  // extended top and bottom so the whole word shows in the cards' tall crops
  'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?auto=format&fit=crop&w=1200&q=75': {
    image: { src: '/media/antimattr-wordmark.webp', alt: 'Antimattr', width: 900, height: 1736 },
    focus: [0.5, 0.5],
  },
  // Pranav Bagla's portrait (2026-11-30, the user's photo) in place of the market-chart stand-in; his face
  // sits left of centre, so the tall crops are anchored on it
  'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=75': {
    image: { src: '/media/pranav-bagla.webp', alt: 'Pranav Bagla', width: 948, height: 631 },
    // his face is 27.6% across the photo: at 0% the desktop card (181 × 222) shows it at its middle; phones'
    // narrower card needs 12% (v4-a.css)
    focus: [0, 0.4],
  },
  // Krishna's portrait (2026-11-30, the user's photo), his face at the middle of the frame
  '/ug/sst/krishna.webp': {
    image: { src: '/media/krishna.webp', alt: 'Krishna', width: 1200, height: 1143 },
    focus: [0.49, 0.3],
  },
  // Tushar in his Samsung Solve for Tomorrow shirt (2026-11-30, the user's photo) for Percevia
  '/ug/sst/percevia.webp': {
    image: { src: '/media/percevia-tushar.webp', alt: 'Tushar, Percevia', width: 1000, height: 1000 },
    focus: [0.49, 0.3],
  },
  '/ug/sst/neosapiens.webp': {
    image: {
      src: '/media/neosapiens-founders.webp',
      alt: 'NeoSapiens’ founders wearing their AI pendant',
      width: 1400,
      height: 890,
    },
    focus: [0.5, 0.3],
  },
};
export const v4_built = {
  ...deckStartups,
  companies: deckStartups.companies.map((c) =>
    c.image && v4Photos[c.image.src] ? { ...c, ...v4Photos[c.image.src] } : c,
  ),
};

/** The pillars' key facts, picked out in their bullets (2026-11-30, the user's ask: names and figures the eye
 *  should land on), one or two per bullet, as the bullets write them. */
export const v4_pillarHighlights = [
  'Founders, CXOs & Industry leaders',
  'Stanford, Oxford, IIM & ISB',
  'SST & PGP peers',
  '₹5 Cr venture fund',
  'VC Demo Days',
  'Scaler Innovation Lab',
  'Content Creator Lab',
  'Founder’s office & EIR roles',
  '12+ global internships',
  '1,200+ hiring partners',
  '500+ hours',
  '4+ shipped products',
  'OpenAI, Meta, Google',
  '30+ tools',
  '3 hackathons',
  '2+ Global immersions',
  '6+ Visits',
  '4+ Winter Treks',
  'Mokobara, Ajio, Practo & Quenzy',
  'Family Business track',
  'Harvard Business School',
] as const;

/** The pillars as a paragraph and a foot (2026-11-30, the user's idea: logos or pills at the bottom of each
 *  card give it weight and catch the eye; the copy rewritten around them). Each paragraph is the card's own
 *  line and bullets, no new facts; the logos are white marks in public/logos/pillars/ (Stanford's wordmark
 *  from Wikimedia Commons, public domain), each at a height that reads as one size. */
const L = (name: string, alt: string, h: number) => ({ src: `/logos/pillars/${name}.png`, alt, h });
export const v4_pillarDetails = [
  // every subtext two lines and every paragraph three on desktop (2026-11-30, the user's ask: the same length
  // on every card), from the card's own line and bullets and the page's own facts
  {
    line: '250+ hours with the founders, CXOs and investors who build, run and fund real companies.',
    text: 'Learn from founders, CXOs, industry leaders and professors from the world’s top schools, beside a selective cohort and talented SST & PGP peers.',
    logos: [
      L('stanford', 'Stanford', 19),
      L('oxford', 'Oxford', 22),
      L('iima', 'IIM Ahmedabad', 26),
      L('isb', 'ISB', 18),
    ],
  },
  {
    line: 'A MicroSaaS tool, D2C brand, content channel and your own startup, all with real customers.',
    text: 'Build each one with Scaler Innovation Lab and SST tech co-founders behind you, plus a Content Creator Lab for your own creator-preneur journey.',
    pills: ['₹5 Cr venture fund', 'VC Demo Days', '50+ investors'],
  },
  {
    line: 'Work inside companies from your first summer, from startups to MNCs, in India and abroad.',
    text: 'Take founder’s office and EIR roles at top Indian startups, or intern abroad, with hiring partners across MNCs and AI companies, from Year 1.',
    pills: ['12+ global internships', '1,200+ hiring partners'],
  },
  {
    line: 'Build AI agents and products that real businesses use, and no coding background is needed.',
    text: '500+ hours of applied AI across 30+ tools and 3 hackathons alongside SST, then ship 4+ real products with 1:1 mentorship from practitioners at',
    logos: [L('openai', 'OpenAI', 17), L('meta', 'Meta', 15), L('google', 'Google', 18)],
  },
  {
    line: 'Study business on factory floors and in global hubs, from Singapore to India’s textile mills.',
    text: 'Join immersions at top schools abroad, visit India’s factories and company headquarters, and go on winter treks and cultural trips across India.',
    pills: ['2+ global immersions', '6+ industry visits', '4+ winter treks'],
  },
  {
    line: 'Solve real problems for real businesses, from leading brands to the one your family runs.',
    text: 'Work on live briefs from brands like these, study Harvard Business School cases, and take an optional Family Business track from Year 3.',
    logos: [
      L('ajio', 'AJIO', 17),
      L('mokobara', 'Mokobara', 13),
      L('practo', 'Practo', 16),
      L('hbs', 'Harvard Business School', 22),
    ],
  },
] as const;
