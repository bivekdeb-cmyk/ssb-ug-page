/**
 * /reviewed's own copy (2026-12-02, the team's review of /v6, built as /reviewed: the new section order and two lists of comments).
 * Everything here spreads /v4's or the UG deck's and changes only what the review asked, so /v4 and /v5 keep
 * theirs. DRAFT marks wording the review asked to be rephrased, for the team to confirm.
 */
import type { NavContent } from '@/sections/site/navdata';
import { SSB_NAV } from '@/sections/site/navdata';
import { deckHero, deckInternshipStats, deckOutcomes } from './deck';
import { admissionsUg, faqsUg, ugB_pillars, ugD_admissions } from './ug';
import { v4_heads } from './v4';

/** The navbar without "Download Brochure" (the review: it pulls focus); Login in its place, as a text link.
 *  PLACEHOLDER href: the login link to come. */
export const v7_nav: NavContent = {
  ...SSB_NAV,
  // this page's own sections (SSB_NAV's links point at `/`'s)
  links: SSB_NAV.links.map((l) => ({ ...l, href: l.href.replace(/^\/#/, '#') })),
  secondary: { label: 'Login', href: '#login' },
};

/** The first fold's facts (the review: "4 years, Bangalore, 1,200 hiring partners"): the deck's first two, then
 *  the hiring partners in the careers figures' own words. */
const partners = deckOutcomes.figures.find((f) => f.value === '1,200+')!;
export const v7_heroFacts = [
  ...deckHero.facts.slice(0, 2),
  { label: 'Hiring partners', value: partners.value, caption: 'from startups to MNCs' },
];

/** The six pillars in the review's order: faculty, businesses, live projects and family business (moved up so
 *  the family business track is seen early), AI products, immersions, internships. The internships pillar
 *  rephrased (no "from Year 1") and without "12+ global internships" (SST's figure, read as ours). */
const pillar = (label: string) => ugB_pillars.days.find((d) => d.label === label)!;
const pillarOrder = ['Faculty & peers', '4 real businesses', 'Live projects', 'AI products', 'Immersions', 'Internships'];
export const v7_pillars = {
  ...ugB_pillars,
  title: `${v4_heads.pillars.title}|${v4_heads.pillars.lead}`,
  days: pillarOrder.map((label, i) => {
    const d = pillar(label);
    const chip = `Pillar ${String(i + 1).padStart(2, '0')}`;
    if (label === 'Live projects') return { ...d, chip, label: 'Live projects & family business' };
    if (label === 'Internships')
      return {
        ...d,
        chip,
        // DRAFT (the review: rephrase "Internships from Year 1")
        title: 'Internships at top startups & MNCs',
        line: 'Work inside real companies while you study',
        points: d.points.filter((p) => !p.includes('global internships')),
      };
    return { ...d, chip };
  }),
};

/** Section headers the review renamed or reframed. */
export const v7_heads = {
  ...v4_heads,
  // the review: "Reframe the line as 'Learn directly from CXOs and business leaders'"
  founders: { ...v4_heads.founders, sub: 'Learn directly from CXOs and business leaders.' },
  built: { ...v4_heads.built, eyebrow: 'Proven startup success' },
  // the investors on their own (the review: "Founders & Investors", mentors moved lower)
  investors: {
    eyebrow: 'Founders & Investors',
    title: 'Investors and founders, on campus.',
    sub: 'From Sequoia, Peak XV, McKinsey, Cashfree and Lightrock.',
  },
  // the mentors (Kunal Shah's group), lower down as "Supported by"
  supporters: {
    eyebrow: 'Supported by',
    title: 'Backed by the people who built India’s startups.',
    sub: 'Zomato, Flipkart, Paytm, CRED and Peak XV.',
  },
  // no "Five ways" (the review): four chapters now, the internships moved to the careers
  usps: {
    eyebrow: 'Curriculum',
    title: 'Learn by doing.|Out of the classroom, into the market.',
    sub: 'Real businesses, live projects, AI products and immersions.',
  },
  admissions: { ...v4_heads.admissions, title: 'Six steps to your offer.' },
  // the campus's size (the review: "Call out the 20-acre campus"; the user's OK, 2026-12-02)
  campus: { ...v4_heads.campus, title: 'A fully residential 20-acre campus.|In Bengaluru.' },
};

/** The careers: the placements first, as "Proven placement success" (the review's eyebrow), on the careers
 *  card the user sent (2026-12-02): the deck's title in full, the recruiter line under it, a "Scaler schools
 *  stats" strip over six figures (3 × 2) and the placement report card. Every figure is already in the repo
 *  (placements.stats, v4_careers, deckOutcomes). */
export const v7_outcomes = {
  ...deckOutcomes,
  eyebrow: 'Proven placement success',
  title: 'Stellar Career Prospects. Internships from your first year. Offers before you graduate.',
  sub: deckOutcomes.recruitersTitle,
  figures: [
    { value: '3.2x', label: 'Average salary hike', short: 'Average salary hike', note: 'Cohort 1' },
    { value: '₹26L', label: 'Top 25% avg. CTC', short: 'Top 25% avg. CTC', note: 'Cohorts 1 & 2' },
    { value: '₹30.7L', label: 'Top 10% average CTC', short: 'Top 10% average CTC', note: 'Cohorts 1 & 2' },
    { value: '₹44LPA', label: 'Highest pre-placement offer', short: 'Highest PPO', note: 'SST UG' },
    { value: '500+', label: 'Hiring partners', short: 'Hiring partners', note: 'SSB PGP · Cohorts 1 & 2' },
    { value: '12', label: 'Global internships', short: 'Global internships', note: 'SST UG' },
  ],
  press: {
    kicker: 'Placement report',
    date: 'SSB PGP',
    title: 'Strong career outcomes. Exceptional growth.',
    byline: 'A 3.2x average salary hike for the founding cohort',
    sub: 'A 3.2x average hike for the founding cohort, and 500+ hiring partners across two cohorts.',
    cta: 'Download the placement report',
    // PLACEHOLDER href: the report isn't online yet (v4's careers card uses the same anchor)
    href: '#placement-report',
    icon: 'download' as const,
  },
};

/** Then the internships' Year 1 figures under them (the review), with SST's global internships named as SST's
 *  (the review: "make it clear that this is a past stat of SST"). */
export const v7_internHead = {
  eyebrow: 'Internships',
  title: 'Every student interns.|Real companies, in India and abroad.',
  sub: 'Founder’s office & EIR roles at top Indian startups.',
};
export const v7_internStats = deckInternshipStats.map((s) =>
  s.eyebrow === 'Global'
    ? { ...s, eyebrow: 'Global · SST', label: 'Global internships by SST students, from Bali to New York', caption: 'Global internships by SST students, from Bali to New York' }
    : s,
);

/** The admission steps with the application fee as a step of its own, before the interviews (the review). */
const steps = admissionsUg.steps.flatMap((s) =>
  s.title === 'Application Online'
    ? [
        { ...s, text: 'Submit your application with academic records, achievements and a video essay.' },
        { title: 'Pay Application Fee', text: 'Pay the application fee to complete your application, before the interview rounds.' },
      ]
    : [s],
);
/** The UG intake's year as 2027 (the review: "In FAQ, make 2026 -> 2027 everywhere consistently"); the
 *  eligibility in the admissions block says the same sentence, so it changes with it. */
const to2027 = (t: string) => t.replace(/\b2026\b/g, '2027');
export const v7_admissions = {
  ...ugD_admissions,
  lede: 'Six steps, from an information session to your offer. Only 100 seats.',
  steps,
  eligibility: admissionsUg.eligibility.map((e) => ({ ...e, text: to2027(e.text) })),
};

export const v7_faqs = faqsUg.map((f) => ({
  question: to2027(f.question),
  answer: to2027(
    f.answer.replace(
      'your online application with a video essay, the interview rounds',
      'your online application with a video essay, the application fee, the interview rounds',
    ).replace('Five steps:', 'Six steps:'),
  ),
}));
