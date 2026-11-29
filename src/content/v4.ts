/**
 * V4's own content (/v4, src/app/v4/page.tsx): V1's objects (content/ug.ts) spread, with the fields V4
 * changes overridden. No new copy here: only media and presentation. Never edit ug.ts or deck.ts for V4
 * (V1 reads them).
 */
import { deckOutcomes } from './deck';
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

export const v4_business = {
  ...ugC_business,
  cards: ugC_business.cards.map((c, i) => ({ ...c, image: ART[i] ?? c.image, position: '50% 50%' })),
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
 * tall card SSB's own convocation photo over the 100% internship placement (both SSB's cohorts).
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
    stats: ['3.2×', '87%', '55%+'].map((v) => {
      const s = placements.stats.find((x) => x.value === v)!;
      return { value: s.value, label: s.label };
    }),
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
    {
      ...careerFig('₹30.7L'),
      label: 'Top 10% average CTC, SSB cohorts 1 & 2; the top quartile averaged ₹25.7L',
    },
  ],
  tall: {
    ...careerFig('100%'),
    label: 'Internship placement across both SSB cohorts, from startups to MNCs',
    // the founding cohort at convocation, the group in caps and gowns (1400px; sharper than the close crop)
    image: img(
      '/media/why-story-cohort.webp',
      'SSB’s founding cohort in caps and gowns at convocation',
      1400,
      807,
      '50% 35%',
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
  vision: { eyebrow: 'Launch film', title: 'The vision behind the programme.' },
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
  pillars: {
    title: 'Graduate with 3 career paths.',
    lead: 'Your own startup, your family business, or a top startup or MNC.',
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
