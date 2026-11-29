import { heroFrame, type HeroFrameContent } from '@/content/home';
import { alumni, cohort2025 } from '@/content/alumni';
import { faqs } from '@/content/admissions';
import type { Faq } from '@/content/admissions';
import type { Venture } from '@/content/community';
import { labBand, labVentures } from '@/content/innovation-lab';
import { placements } from '@/content/placements';
import type { BuiltCard, BuiltContent } from '@/sections/built/BuiltCards';
import type { PlacementsContent } from '@/sections/placements/types';
import type { WhyBreakerCopy, WhyFigure } from '@/sections/why/types';
import { why } from '@/content/why';
import { faqsUg, internshipsUg } from '@/content/ug';

/*
 * The deck variant (/v7, 2026-10-28, the user's ask): the home page in the order and words of the
 * stakeholders' deck ("SSB Website vF _ Sep'26", 30 slides), each slide named beside its content.
 * Sections already built for vFinal are reused as they are, fed this copy where theirs differs.
 *
 * Photos in public/deck are from Unsplash (free licence), stand-ins until the team's own arrive:
 * the student startups, the AI products, the success stories, two lab startups and the closing band.
 * Copy marked PLACEHOLDER is the deck's own unfinished copy ("₹XCr+", "[app name]").
 */

/** Slide 2: vFinal's first fold, its eyebrow without "Full-Time" (2026-10-28, the user's ask). */
export const deckHero: HeroFrameContent = {
  ...heroFrame,
  // UG (the copy deck, Nov 2026). The headline is the deck's option 1; options 2 and 3 are in
  // content/ug.ts (?hero=2, ?hero=3). No deadline: the deck has none.
  deadline: undefined,
  eyebrow: 'UG Programme',
  // no-break spaces in "the next" and "founders & business leaders", so a phone breaks it in three
  // ("A UG Program built for / the next generation of / founders & business leaders")
  title: 'A UG Program built for the\u00a0next generation of founders\u00a0&\u00a0business\u00a0leaders',
  line: ['Learn by building businesses', 'Taught by CXOs & Founders', 'AI proof curriculum'],
  // PLACEHOLDER hrefs, until the waitlist form and the brochure have links
  primaryCta: { label: 'Join the early waitlist', href: '#waitlist' },
  secondaryCta: { label: 'Download Brochure', href: '#brochure' },
  logosLabel: 'Built by 100+ Industry leaders',
  backedBy: 'Backed by Sequoia, Tiger Global, Lightrock',
  // the deck's three boxes, each under a small label (ours: the deck gives the facts only). The proof
  // bar's figures are in the careers figures (deckOutcomes), not here: the first fold keeps three (2026-11-27)
  facts: [
    { label: 'Duration', value: '4 years', caption: 'incl Internship & study abroad' },
    { label: 'Campus', value: 'Bangalore', caption: 'New-age campus at India’s Silicon Valley' },
    { label: 'Cohort', value: 'Only 100 seats', caption: 'highly talented peers' },
  ],
};

/** Slide 3: the five figures (the deck's order on its slide), the audited report, the recruiters. */
export const deckPlacements: PlacementsContent = {
  ...placements,
  eyebrow: 'Outcomes',
  title: 'Placement highlights.|Where our first cohorts went.',
  // not "audited": the report isn't audited yet (2026-11-16, the team's review)
  reportLabel: 'Download Placement Report',
  // The showcase reads its first figures from the photo cards (₹25.7L, 3.2x); these follow them.
  v3Cohorts: [
    { value: '₹19L', label: 'Average CTC' },
    { value: '87%', label: 'Switched industries or roles' },
    { value: '55%+', label: 'Digital & AI-first roles' },
  ],
  recruitersTitle: 'Our recruiters: MNCs, AI companies & top startups',
};

/** Slide 4: the Kamath breaker (2026-10-28, the user's reference): "Why SSB" over the question, his
 *  words in full under it, who said them, then the two figures with their sources. */
export const deckWhy: WhyBreakerCopy = {
  // (later, 2026-10-28, the user's reference) the eyebrow, the question as the title, his words in full
  // as the line, who said them under it; no roles
  eyebrow: 'Why SSB',
  title: 'Why the traditional MBA doesn’t work',
  sub: '“If you’re 25 and going to an MBA college today, you must be some kind of idiot, if you ask me.”',
  note: 'Nikhil Kamath, Co‑founder, Zerodha',
};
/** The two figures with their sources, in full (the second's whole line, the user's reference) */
export const deckWhyFigures: WhyFigure[] = why.figures;

/** Slide 5: the eight alumni and "Your peers come from". Avendus, Razorpay and The Whole Truth lead
 *  (2026-11-16, the team's review: "in the first fold"): the grid fills column by column (two rows on
 *  the web, three on a phone), so the first three are the phone's first column and the web's first
 *  three cards. */
const alumniBy = new Map(alumni.map((a) => [a.company.name, a]));
const alumniFirst = ['Avendus', 'Razorpay', 'The Whole Truth', 'Blinkit', 'Urban Company', 'Emergent', 'BharatPe', 'Ninjacart'];
export const deckAlumni = {
  eyebrow: 'Alumni',
  title: 'A strong alumni base.|Already at Avendus, Razorpay, The Whole Truth and more.',
  sub: 'From software, sales and finance into strategy, growth and investing roles.',
  // then the 2025 cohort (2026-11-20, the team's ask: 30+ cards), those with a portrait first
  people: [
    ...alumniFirst.map((name) => alumniBy.get(name)!),
    ...cohort2025.filter((a) => a.photo),
    ...cohort2025.filter((a) => !a.photo),
  ],
  peersTitle: 'Your peers come from',
};

/** Slide 6: the student startups on vFinal's Built at SSB cards (2026-10-28, the user's ask), with this
 *  variant's photos. Listed as the deck's two rows interleaved: the cards fill their two rows column by
 *  column, so row 1 runs along the top and row 2 under it. Figures only where the deck gives one. */
// (2026-11-16, the team's review: "images need to be replaced") each startup's own photo in place of
// Unsplash's, cropped 4:5 to the card (public/deck/built, sources in CREDITS.md). (2026-11-19, the user's
// ask: "the images look out of place") every card a photo of its founders, with the product where there
// is one: from the team's Drive, then the founders' own posts. Onlyfeet's founder has no photo anywhere,
// so its card shows the socks at SSB's D2C Bazaar
const built = (src: string, alt: string) => ({ src: `/deck/built/${src}.webp`, alt, width: 800, height: 1000 });
const startupsRow1: BuiltCard[] = [
  {
    company: 'Dream Kit',
    sector: 'STEAM toys',
    by: 'Aashish US',
    blurb: 'A homegrown STEAM toy brand used across schools, built while holding a full-time role at The Whole Truth.',
    stat: { value: '₹2Cr', label: '12,000+ students reached' },
    image: built('dream-kit', 'Dream Kit’s founders showing Anupam Mittal their Boombox Speaker kit at SSB'),
    focus: [0.5, 0.5],
  },
  {
    company: 'Chaubaraa',
    sector: 'Fragrance',
    by: 'Chavda Tirthrajsinh, Geetika Mehta & Malika Gupta',
    blurb: 'Solid and liquid perfumes inspired by familiar memories, emotions and characters.',
    stat: { value: '₹30L+', label: 'ARR' },
    image: built('chaubaraa', 'Chaubaraa’s founders behind their perfume stall at SSB'),
    focus: [0.5, 0.45],
  },
  {
    company: 'Personal brand',
    sector: 'Creator economy',
    by: 'Paritosh Sinha',
    blurb: 'Skipped placements to build his creator business full-time; now fielding publishing offers for his debut book.',
    stat: { value: '200K', label: 'Followers, up from 8K' },
    image: built('paritosh-sinha', 'Paritosh Sinha beside a stack of history books'),
    focus: [0.5, 0.5],
  },
];
const startupsRow2: BuiltCard[] = [
  // Gredo under Dream Kit (2026-11-16, the team's review: "Dream Kit and Gredo in the first fold"): the
  // two share the first column, the first fold on a phone as on the web
  {
    company: 'Gredo',
    sector: 'Protein food',
    by: 'Sanskriti Deshmukh',
    blurb: 'A protein-food brand live on Zomato and Swiggy, with vending machines across Bangalore.',
    stat: { value: '₹1Cr+', label: 'ARR' },
    image: built('gredo', 'Gredo’s founders beside their protein vending machine'),
    focus: [0.5, 0.5],
  },
  {
    company: 'Onlyfeet',
    sector: 'Fashion',
    by: 'Mahnoor Z Mistry',
    blurb: 'Premium novelty socks in collectible cans, with quirky designs for Gen Z and millennials.',
    stat: { value: '₹28L+', label: 'ARR' },
    image: { ...built('onlyfeet', 'Onlyfeet’s novelty socks at SSB’s D2C Bazaar'), width: 720, height: 900 },
    focus: [0.5, 0.5],
  },
  {
    company: 'Gradesense',
    sector: 'AI · EdTech',
    by: 'Ayush Poojary',
    blurb: 'An AI platform that evaluates descriptive and handwritten assessments at scale.',
    image: { ...built('gradesense', 'Ayush Poojary pitching GradeSense at SSB'), width: 640, height: 800 },
    focus: [0.5, 0.5],
  },
  {
    company: 'Tally Konnect',
    sector: 'Family business',
    by: 'Moh Agarwal',
    blurb: 'Joined the family business after SSB and launched its ERP automation platform.',
    image: { ...built('tally-konnect', 'Moh Agarwal, Tally Konnect’s founder'), width: 640, height: 800 },
    focus: [0.5, 0.5],
  },
  {
    // the app's name (2026-11-16; the deck had "[app name]"): Valzy, valzy.co.in, where LinkedIn lists Yash
    // Ramchandani. TO CONFIRM with the team that it is his
    company: 'Valzy',
    sector: 'Mobility',
    by: 'Yash Ramchandani',
    blurb: 'A smart valet platform, built from scratch, that streamlines car handovers at high-footfall venues.',
    image: { ...built('valzy', 'Yash Ramchandani, Valzy’s founder'), width: 720, height: 900 },
    focus: [0.5, 0.5],
  },
];

// UG, section 3 part 1: what Scaler students did before 20, on the startup cards. Each card: the
// venture and its school, who, the deck's description, and the deck's overlay as the figure over the
// photo. A card with no photo of its own yet stands on /ug/photo-to-come.svg (PLACEHOLDER).
const TBC = { src: '/ug/photo-to-come.svg', width: 800, height: 1000 };
const ugStory = (company: string, by: string, value: string, label: string, blurb: string, image?: { src: string; alt: string; width: number; height: number }, focus: [number, number] = [0.5, 0.5]): BuiltCard => ({
  company,
  sector: '',
  by,
  blurb,
  stat: { value, label },
  image: image ?? { ...TBC, alt: `Photo to come: ${company}` },
  // where the face is in the photo (x, y from the top left), so the crop keeps it (2026-11-26)
  focus,
});
const ugStories: BuiltCard[] = [
  ugStory('Internship in San Francisco · SST', 'Naga Chaitanya', 'San Francisco', 'Founder’s office, YC-backed startup', 'Founder’s office at Pocket, a YC-backed startup in San Francisco', { src: '/media/san-francisco-golden-gate-1280.webp', alt: 'The Golden Gate Bridge, San Francisco', width: 1280, height: 853 }),
  ugStory('NeoSapiens · Scaler Innovation Lab', 'Scaler Innovation Lab startup', 'Shark Tank India', 'Funded by the Sharks', 'An AI-native wearable pendant, funded on Shark Tank India', { src: '/ug/sst/neosapiens.webp', alt: 'NeoSapiens, a Scaler Innovation Lab startup', width: 561, height: 316 }, [0.65, 0.3]),
  ugStory('Dream Kit · SSB', 'Aashish US', '₹2 Cr', 'Toy brand · 12,000+ customers', 'A ₹2 Cr STEAM toy brand with 12,000+ customers, built alongside a full-time job', built('dream-kit', 'Dream Kit’s founders showing Anupam Mittal their Boombox Speaker kit at SSB')),
  ugStory('Percevia · SST', 'Tushar', '₹25 Lakh', 'Samsung grant, in 2nd year', 'A ₹25L Samsung grant in 2nd year, for AI glasses for the visually impaired', { src: '/ug/sst/percevia.webp', alt: 'Tushar with Percevia’s AI glasses', width: 1920, height: 1080 }, [0.92, 0.3]),
  ugStory('First Student at Apple · SST', 'Krishna', 'Apple', 'First student at Apple, in 2nd year', 'The first student at Apple, through the Apple Academy in 2nd year', { src: '/ug/sst/krishna.webp', alt: 'Krishna at Apple', width: 715, height: 403 }, [0.9, 0.3]),
  ugStory('₹2L/month Internship in Singapore · SST', 'Sourashish Sarkar', '₹2L/month', 'Global internship in Singapore', 'A ₹2L/month global internship in Singapore, in 2nd year', { src: '/ug/sst/sourashish.webp', alt: 'Sourashish Sarkar', width: 339, height: 369 }, [0.5, 0.35]),
  ugStory('Gredo · SSB', 'Sanskriti Deshmukh', '₹1 Cr+ ARR', 'Vending machines across Bengaluru', 'A ₹1 Cr+ ARR protein-food brand, on Swiggy, Zomato and vending machines', built('gredo', 'Gredo’s founders beside their protein vending machine')),
  ugStory('Antimattr · Scaler Innovation Lab', 'Built at Scaler Innovation Lab', 'Y Combinator', 'Selected for YC · Backed by WTFund', 'Voice-first AI hardware, selected for YC and backed by WTFund', { src: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?auto=format&fit=crop&w=1200&q=75', alt: 'Wireless earbuds (stand-in photo)', width: 1200, height: 800 }),
  ugStory('Trackaroo · SST', 'Pratyush', '₹25 Lakh', 'Revenue · Clients like Tata & Ather', '₹25L revenue from a dealership platform used by Tata and Ather', { src: '/ug/sst/trackaroo.webp', alt: 'Pratyush, Trackaroo', width: 1012, height: 604 }, [0.42, 0.3]),
  // PLACEHOLDER: the deck has "[Name]"
  ugStory('Product Intern at Fam · SST', '[Name], from Uttar Pradesh', '2 Crore+ users', 'PM intern at YC-backed Fam', 'PM intern at YC-backed Fam, building for 2 Cr+ users', { src: 'https://images.unsplash.com/photo-1509017174183-0b7e0278f1ec?auto=format&fit=crop&w=1200&q=75', alt: 'A phone in hand (stand-in photo)', width: 1200, height: 800 }),
  ugStory('Investing at Avendus · SSB', 'Pranav Bagla', 'Avendus', 'Fresher → Investment Advisor', 'From fresher to investment advisor at Avendus', { src: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=75', alt: 'A market chart on a screen (stand-in photo)', width: 1200, height: 800 }),
  ugStory('Chaubaraa · SSB', 'Three SSB students', '₹30L+ ARR', 'Perfume brand', 'A ₹30L+ ARR perfume brand, built by three SSB students', built('chaubaraa', 'Chaubaraa’s founders behind their perfume stall at SSB')),
  // PLACEHOLDER: the deck has "[Name]"
  ugStory('Voice AI at 20 · SST', '[Name], from Telangana', 'Voice AI', 'Backed by an ex-JioHotstar Director', 'A voice AI concierge, backed by an ex-JioHotstar Director', { src: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=75', alt: 'A studio microphone (stand-in photo)', width: 1200, height: 800 }),
  ugStory('Onlyfeet · SSB', 'Mahnoor Z Mistry', '₹28L+ ARR', 'Premium socks brand', 'A ₹28L+ ARR socks brand, in collectible cans for Gen Z', { ...built('onlyfeet', 'Onlyfeet’s novelty socks at SSB’s D2C Bazaar'), width: 720, height: 900 }),
];
export const deckStartups: BuiltContent = {
  eyebrow: 'Our proven outcomes',
  title: 'Scaler students didn’t settle for theory.',
  titleTail: 'Here’s what they did instead, before 20.',
  label: 'What Scaler students did before 20',
  companies: ugStories,
};

/** Slide 7: the quote under the investors' row, and the VC events (the deck's note). */
export const deckOnCampus = {
  quote:
    'The energy at SSB & SST was intentional. The ideas students shared were grounded in reality, and with the kind of support and ecosystem they have here, they’re definitely on the right track to building things that matter.',
  name: 'Sidhant Goyal',
  role: 'Ex-Sequoia, McKinsey & Company',
  photo: '/people/sidhant-goyal.webp',
  events: {
    value: '20+',
    label: 'VCs on campus',
    text: 'At Navera and SAIS’26, the Scaler Innovation Lab’s own events, students pitch to and network with the investors.',
  },
};

/** Slides 9–12: the four USPs, in vFinal's words ("Five ways SSB teaches business", its rail's labels
 *  and lines), in the deck's order (2026-10-28, the user's ask). */
export const deckUsps = {
  // UG, section 7: the curriculum's five pillars
  eyebrow: 'Curriculum',
  title: 'Five pillars, four years.|All of them by doing.',
  sub: 'Go on immersions, build businesses, ship AI products, solve live projects and intern from Year 1.',
  items: [
    { id: 'usp-business', num: '01', label: 'Build 4 real businesses', line: 'Learn business by running four of them.', icon: 'learn' },
    { id: 'usp-ai', num: '02', label: 'Ship 4+ AI products', line: 'No coding background needed.', icon: 'ai' },
    { id: 'usp-immersions', num: '03', label: 'Immersions', line: 'The best business lessons aren’t taught in a classroom.', icon: 'immersions' },
    { id: 'usp-projects', num: '04', label: 'Live consulting projects', line: 'Solve real case studies by known companies.', icon: 'projects' },
    { id: 'usp-internships', num: '05', label: 'Internships from Year 1', line: 'Every student interns.', icon: 'internship' },
  ] as const,
};

/** Slide 9: the two businesses, in the deck's words, as vertical cards (2026-10-28, the user's ask): the
 *  video on top, the programme, a line under it, three figures in a highlighted strip, and its proof. */
export const deckBusinesses = {
  title: 'Build 2 real businesses. Pitch to VCs.|Graduate with founder experience.',
  cards: [
    {
      label: 'The D2C Startup Challenge',
      // the deck's own wording (2026-10-28, the user's ask: the figures in the line, not a strip)
      sub: 'Build a live D2C brand. Target ₹5L+ revenue within 6 weeks. ₹25,000 in startup funding. End-to-end execution: sourcing, branding, packaging & pricing.',
      // the same, as points (2026-11-16, the team's review: "points or pills, it's a paragraph now")
      points: [
        'Build a live D2C brand',
        '₹25,000 in startup funding',
        'Target ₹5L+ revenue in 6 weeks',
        'Own sourcing, branding, packaging & pricing',
      ],
      stats: [
        { value: '₹25K', label: 'Startup funding' },
        { value: '₹5L+', label: 'Revenue target' },
        { value: '6 weeks', label: 'To get there' },
      ],
      proof: { tag: 'Year 1 result', text: 'Our first cohort generated ₹15L+ revenue in 1 month.' },
      image: '/learn/d2c.jpg',
      video: { id: 's0KKS3FxNUU', title: 'D2C Startup Challenge - Scaler School of Business' },
    },
    {
      label: 'The Hustle Program',
      sub: 'Go from MVP to revenue to raising VC capital. ₹50,000 in funding to start, a ₹25L funding pathway and a VC Demo Day pitch. Backed by Lightrock, Peak XV & Sidhant Goyal.',
      points: [
        'Go from MVP to revenue to VC capital',
        '₹50,000 in funding to start',
        'A ₹25L funding pathway',
        'Pitch at a VC Demo Day',
        'Backed by Lightrock, Peak XV & Sidhant Goyal',
      ],
      stats: [
        { value: '₹50K', label: 'Funding to start' },
        { value: '₹25L', label: 'Funding pathway' },
        { value: 'VC', label: 'Demo Day pitch' },
      ],
      proof: { tag: 'Year 1 teams', text: 'From a fintech to “an Apple Watch for pet dogs.”' },
      image: '/learn/hustle.jpg',
      video: { id: '6V9RgMnFFaU', title: 'Next $Billion Dollar Idea? Business School Students Pitch to VCs' },
    },
  ],
};

/** Slide 9: under the two businesses, the four ways they are backed. */
export const deckBusinessFacts = {
  // UG, pillar 1: the four businesses, as the photo cards. PLACEHOLDER photos (the site's own, stand-ins)
  title: 'The 4 businesses',
  items: [
    { title: 'MicroSaaS Tool', text: 'Build an AI tool that small businesses pay for.', image: '/media/lab-space-800.webp' },
    { title: 'D2C Brand', text: 'Launch a brand and sell it through India’s festive rush.', image: '/media/d2c-bazaar-800.webp' },
    { title: 'Content Channel', text: 'Grow an audience that buys and brings in brand deals.', image: '/immersions/creator-preneur-track.webp' },
    { title: 'Your Own Startup', text: 'Turn your best idea into a funded company.', image: '/media/why-story-mittal-800.webp' },
  ],
};

/** Slide 10: three steps, then the kinds of products students build. */
export const deckAiProducts = {
  // UG, pillar 2. The header, the chips (as the steps' badges and figures) and the four products are
  // the deck's; the three steps' titles are the site's own.
  eyebrow: 'Master AI for business',
  title: 'Ship 4+ AI products.|No coding background needed.',
  sub: 'Build in Scaler’s Innovation Lab, home to startups selected for Y Combinator and funded on Shark Tank India.',
  steps: [
    {
      title: 'Learn the tools.',
      line: '500+ hours of applied AI across 30+ AI tools: ChatGPT, Claude, Gemini, Lovable, Cursor, n8n, Zapier, ElevenLabs, Sarvam AI and 21 more.',
      tools: ['ChatGPT', 'Claude', 'Gemini', 'Lovable', 'Cursor', 'n8n', 'Zapier', 'ElevenLabs'],
      badges: ['30+ AI tools', '500+ hours of applied AI'],
    },
    {
      title: 'Build with mentors, not manuals.',
      line: '1:1 mentorship from experts from OpenAI, Meta and Google.',
      mentors: [
        { name: 'Arvind N', org: 'GPT-3 / GPT-4', photo: '/sessions/arvind-neelakantan.webp', logo: '/logos/marks/lead-openai.png' },
        { name: 'Varun Mohan', org: 'Google DeepMind', photo: '/sessions/varun-mohan.webp', logo: '/logos/marks/lead-google.png' },
        { name: 'Yash Kumar', org: 'OpenAI', photo: '/sessions/yash-kumar-avatar.webp', logo: '/logos/marks/lead-openai.png' },
      ],
      badges: ['Mentors from OpenAI, Meta & Google'],
    },
    {
      title: 'Ship something real.',
      line: 'Build AI agents that real businesses use, across 3 hackathons with SST.',
      figures: [
        { value: '4+', label: 'AI products shipped' },
        { value: '3', label: 'Hackathons with SST' },
      ],
    },
  ],
  productsTitle: 'The 4 products you’ll ship',
  // PLACEHOLDER images: the site's phone mock-ups of other apps, until each product's own mockup arrives
  products: [
    { title: 'WhatsApp Customer Assistant', text: 'Answers queries and takes bookings for a local business', image: '/deck/products/language.webp' },
    { title: 'AI Invoice & GST App', text: 'Turns bill photos into GST invoices', image: '/deck/products/expense.webp' },
    { title: 'AI Sales Agent', text: 'Finds leads, writes outreach and books meetings', image: '/deck/products/negotiation.webp' },
    { title: 'AI Voice Agent', text: 'Calls customers in Hindi and English', image: '/deck/products/interview.webp' },
  ],
};

/** Slide 11: the immersions in the deck's words (2026-10-28, the user's ask: the page's cards, the Jio
 *  Creative Labs photo with its line, then the SSB creators). Trips and creators are vFinal's. */
export const deckImmersions = {
  // UG, pillar 3
  eyebrow: 'Learn beyond the classroom',
  title: 'The best business lessons aren’t taught in a classroom.|Learn on the ground.',
  sub: 'Step onto factory floors, into dark stores and inside global HQs, and see how real companies make, sell and scale.',
  chips: ['6+ industry immersions', '2 global immersions', '1 every term'],
  trips: {
    label: 'Domestic field immersions',
    title: 'Learn on the ground, across India.',
    line: 'Six field immersions, one every term: wholesale markets, a dairy farm, a production line, a dark store, a mega-kitchen and a textile mill.',
    image: '/immersions/farm-trip.webp',
    imageAlt: 'Students out on a farm on a domestic immersion',
  },
  track: {
    label: 'Creator-preneur track',
    title: '6 months inside Jio Creative Labs',
    line: '',
    image: '/immersions/creator-preneur-track.webp',
    creatorsTitle: 'Creators from SSB’s creator lab',
  },
};

/** Slide 12: the live projects (2026-10-28, the user's ask: the page's cards, the companies' own logos,
 *  taken from their sites; Quenzy's site didn't load, so it shows its name). Briefs and photos are
 *  vFinal's. */
export const deckLiveProjects = {
  title: 'Live consulting projects.|With actual companies.',
  sub: 'Several students in this cohort were hired directly because of the quality of their live project work.',
  projects: [
    { company: 'Mokobara', logo: '/logos/live/mokobara.svg', title: 'International expansion', desc: 'Design the APAC strategy for a ₹200Cr business and pitch to its founders.', image: '/live-projects/mokobara.jpg' },
    { company: 'AJIO', logo: '/logos/live/ajio.svg', title: 'Product teardown', desc: 'Map conversion friction from discovery and search to product page and checkout.', image: '/live-projects/ajio.jpg' },
    { company: 'Practo', logo: '/logos/live/practo.svg', title: 'Healthcare growth', desc: 'Grow healthcare GMV across primary, secondary and tertiary care.', image: '/live-projects/practo.jpg' },
    { company: 'Meolaa', logo: '/logos/live/meolaa.png', title: 'Launch strategy', desc: 'Build onboarding flows, brand campaigns and an app-launch roadmap.', image: '/live-projects/meolaa.jpg' },
    { company: 'Quenzy', title: 'Product-market fit', desc: 'Build a PMF and go-to-market strategy across culture, distribution and positioning.', image: '/live-projects/quenzy.jpg' },
    { company: 'StockGro', logo: '/logos/live/stockgro.webp', title: 'Stockathon', desc: 'Trade in a live mock-market simulation under real market conditions.', image: '/live-projects/stockgro.jpg' },
  ] as { company: string; logo?: string; title: string; desc: string; image: string }[],
};

/** Slide 12: each live project's company logo (their own sites, 2026-10-28), shown white on vFinal's
 *  cards in place of the name; Quenzy's site didn't load, so its card keeps the name. */
export const deckLiveLogos: Record<string, string> = {
  Mokobara: '/logos/live/mokobara.svg',
  AJIO: '/logos/live/ajio.svg',
  Practo: '/logos/live/practo.svg',
  Meolaa: '/logos/live/meolaa.png',
  StockGro: '/logos/live/stockgro.webp',
};

/** Slide 13: the lab's heading, its five figures and the four startups the deck names. */
const labByName = new Map(labVentures.map((v) => [v.company, v]));
export const deckLab = {
  band: {
    ...labBand,
    eyebrow: 'Startup ecosystem',
    title: 'Join the heart of the startup ecosystem.|Scaler Innovation Lab.',
    line: 'Network with founders, land internships, and work on real startup projects, 10 steps from your classroom.',
    stats: [
      { value: '10+', label: 'Startups incubated' },
      { value: '₹10Cr+', label: 'Revenue in live businesses' },
      { value: '$1B+', label: 'Combined valuations' },
      { value: '100+', label: 'Team members' },
      { value: '$2M+', label: 'Funding raised' },
    ],
  },
  // vFinal's turn, its green words the deck's (2026-10-28)
  turn: { setup: 'Startups incubated', lead: 'in the Scaler Innovation Lab.', accent: 'incubated' },
  ventures: [
    {
      ...labByName.get('Gahan AI')!,
      founders: ['Pallab Maji', 'Uddalok Majumder'],
      role: 'Co-founders, Ex-OLA',
    },
    {
      company: 'Task Harmony',
      founders: ['Divyam Goel', 'Vaibhav Sawalani'],
      role: 'Co-founders, Ex-Google',
      sector: 'Productivity AI',
      description: 'An AI workspace that plans, assigns and tracks a team’s work, founded by two ex-Google engineers.',
      // PLACEHOLDER banner (its name as a wordmark), in the lab's banner style, until its logo comes
      banner: { src: '/startups/task-harmony.svg', top: '#0E6F78', bottom: '#3A9FA8' },
    },
    {
      ...labByName.get('xSpecies AI')!,
      company: 'xSpecies',
      founders: ['Srikanth Vidapanakal'],
      role: 'Founder, Ex-OLA',
      description: 'Building India’s first humanoid robot, made to work safely in homes, retail, healthcare and logistics.',
    },
    {
      company: 'Neosapiens',
      founders: ['Dhananjay Yadav', 'Aryan'],
      role: 'Co-founders',
      sector: 'AI wearables',
      description: 'An AI-native wearable, built to work with you through the day. Funded.',
      // PLACEHOLDER banner, as Task Harmony's
      banner: { src: '/startups/neosapiens.svg', top: '#4F2AC4', bottom: '#7E5BE3' },
    },
  ] satisfies Venture[],
  /** UG, section 6 ("same as SSB PGP; add the Neosapiens screenshot from Shark Tank too", slice D,
   *  2026-11-27): the main page's six lab startups, then NeoSapiens on its Shark Tank frame. */
  ugVentures: [
    ...labVentures,
    {
      company: 'NeoSapiens',
      founders: ['Dhananjay Yadav', 'Aryan'],
      role: 'Co-founders',
      sector: 'AI wearables',
      description: 'An AI-native wearable pendant that won funding on Shark Tank India.',
      image: '/ug/sst/neosapiens.webp',
      imageAlt: 'NeoSapiens pitching on Shark Tank India',
    },
  ] satisfies Venture[],
};

/** Slide 15: the students' own stories (the internship section's shorts, moved to their own section). */
export const deckStories = {
  // UG, section 9. PLACEHOLDER: the videos are SSB's own student testimonials, until the SST (non-tech)
  // ones are picked
  eyebrow: 'Student voices',
  title: 'Hear from our students.|From the Scaler ecosystem.',
  sub: 'Career pivots, funded startups and new industries, from the people who made them.',
};

/** Slide 24: the stipend in place of the duration. */
export const deckInternshipStats = [
  // UG, pillar 5: the deck's five stat cards
  { eyebrow: 'By 2nd year', figure: ['', '96', '%'], label: 'Secured internships by 2nd year', caption: 'Secured internships by 2nd year' },
  { eyebrow: 'Stipend', figure: ['₹', '2L', '/month'], label: 'Highest internship stipend', caption: 'Highest internship stipend' },
  { eyebrow: 'Companies', figure: ['', '150', '+'], label: 'Companies have hired our interns', caption: 'Companies have hired our interns' },
  { eyebrow: 'Global', figure: ['', '12', ''], label: 'Global internships, from Bali to New York', caption: 'Global internships, from Bali to New York' },
  { eyebrow: 'Top roles', figure: ['', '52', '%+'], label: 'In Product & Founder’s Office roles', caption: 'In Product & Founder’s Office roles' },
];

/** Slide 29: the deck's six questions (the sixth, the Outcomes Report, with its link to come). */
// UG, section 11. DRAFT: the copy deck's FAQ is empty; these are ours, answered only with what the
// deck says elsewhere (content/ug.ts).
export const deckFaqs: Faq[] = faqsUg;

/** Slide 30: the closing band. */
export const deckClose = {
  // UG: the closing band, from the hero's own words
  eyebrow: 'Only 100 seats · Early waitlist open',
  facts: [
    { value: '4 years', label: 'incl. internship & study abroad' },
    { value: 'Bangalore', label: 'On campus' },
    { value: '100', label: 'Seats' },
  ],
  title: 'Your first business starts in Year 1.',
  line: 'A UG Program built for the next generation of founders & business leaders.',
  primaryCta: { label: 'Join the early waitlist', href: '#waitlist' },
  secondaryCta: { label: 'Download Brochure', href: '#brochure' },
  faqHelp: { title: 'Still have questions?', line: 'Talk to an admissions counsellor, one to one.', cta: 'Request a callback', href: '#callback' },
  image: '/campus/classroom.webp',
  imageSmall: '/campus/classroom.webp',
  imageAlt: 'Students in the lecture hall',
};

/** Slide 3 rebuilt (2026-10-28, the user's figures and brief; after Stripe's "backbone of global
 *  commerce" on details.so): a centred title, the six figures in one row between hairlines, then the
 *  founding cohort's photo beside a press card (a newspaper's logo, a title, a line, the report). C1 is
 *  the founding cohort, C2 the second (placements ongoing). */
export const deckOutcomes = {
  // UG, section 3 part 2: the careers bento (the deck's tiles: the figure, its line, its school)
  eyebrow: 'Careers',
  title: 'Stellar Career Prospects.|Internships from your first year. Offers before you graduate.',
  figures: [
    { value: '₹44 LPA', label: 'Offered via PPO to an undergraduate, before placement season even opened', note: 'SST', short: 'PPO to an undergraduate' },
    { value: '₹20.4L', label: 'Average CTC for SST’s first undergraduate batch', note: 'SST', short: 'Avg CTC · first UG batch' },
    { value: '100%', label: 'Internship placement across both SSB cohorts', note: 'SSB PGP', short: 'Internship placement' },
    { value: '₹2L/month', label: 'Highest internship stipend, earned in 2nd year', note: 'SST', short: 'Highest stipend' },
    { value: '₹30.7L', label: 'Top 10% average CTC, SSB cohorts 1 & 2', note: 'SSB PGP', short: 'Top 10% CTC' },
    { value: '12+', label: 'Global internships: Bali, Singapore, New York and Germany', note: 'SST', short: 'Global internships' },
    // the proof bar's hiring partners, moved here from the hero (2026-11-27: one set of figures, said
    // once; its "₹X Cr+" student-startup revenue taken off the same day, the user's call)
    { value: '1,200+', label: 'Scaler hiring partners, from startups to MNCs', note: 'Scaler', short: 'Hiring partners' },
  ],
  // the deck's wide tile. TO CONFIRM: "featured in The Times of India" (the PGP page took the paper's
  // wordmark off on 2026-11-16 as unverified, so it is words here, not the logo)
  press: {
    kicker: 'SSB PGP',
    date: 'Featured in The Times of India',
    title: 'SSB’s founding cohort tripled its pay',
    byline: '3.2x average salary hike',
    sub: 'A 3.2x average salary hike for SSB’s founding cohort, featured in The Times of India.',
    cta: 'Download Brochure',
  } as { kicker?: string; logo?: { src: string; alt: string; width: number; height: number }; date: string; title: string; byline: string; sub: string; cta: string },
  photo: { caption: 'SSB’s founding cohort, Bengaluru' },
  recruitersTitle: 'Our recruiter network: Startups, MNCs & AI companies',
};

/** Career prep (the final page, 2026-10-28, the user's ask: back, above the AI curriculum), in the
 *  website deck's words: its title, the four figures, and the three phases as the line under it. */
export const deckCareerPrep = {
  eyebrow: 'Career prep',
  title: 'Career prep,|running parallel from Month 1.',
  // shortened from the deck's three-phase line (2026-10-28, the user's ask: fewer lines)
  sub: 'Three phases, Clarity, Building and Executing: from 1:1 counselling to mock interviews and salary negotiation.',
  stats: [
    { value: '150+', label: 'Career Prep Hours' },
    { value: '1,100+', label: 'Mock Interviews' },
    { value: '300+', label: 'Hours 1:1 Problem-Solving' },
    { value: '200+', label: 'Hours Domain Prep' },
  ],
};

/** UG, pillar 5: the internship figures on the placement card's layout (DeckOutcomes `content`). */
export const deckInternOutcomes = {
  eyebrow: 'Internships from Year 1',
  title: 'Every student interns.|Work inside real companies from your first summer.',
  figures: [
    { value: '96%', label: 'Secured internships by 2nd year', note: 'By 2nd year', short: 'Interned by 2nd year' },
    { value: '₹2L/month', label: 'Highest internship stipend', note: 'Stipend', short: 'Highest stipend' },
    { value: '150+', label: 'Companies have hired our interns', note: 'Companies', short: 'Companies hiring interns' },
    { value: '12', label: 'Global internships, from Bali to New York', note: 'Global', short: 'Global internships' },
    { value: '52%+', label: 'In Product & Founder’s Office roles', note: 'Top roles', short: 'Product & Founder’s Office' },
  ],
  press: { ...internshipsUg.highlight, href: '#waitlist', icon: 'arrow' as const },
  photo: { caption: '' },
  recruitersTitle: '',
};
