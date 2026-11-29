// The SSB UG programme's landing page: the copy deck "SSB UG: Website copy" (Nov 2026), section by
// section. Copy is the deck's, verbatim where it gives a line. Where the deck gives none (a
// placeholder figure, a photo still to come, the FAQ) it is marked PLACEHOLDER or DRAFT here.
// CTA hrefs are placeholders until real destinations are agreed.

// Stand-in photos (Unsplash, free licence; hotlinked from images.unsplash.com, credited in
// public/media/CREDITS.md) fill every slot that has no photo of our own yet. They show places and
// things, never a stand-in face for a named student.
import { admissionsV4 } from '@/content/admissions';
import type { AdmissionsContent } from '@/sections/admissions/AdmissionsV4';

export const WAITLIST = '#waitlist';
export const BROCHURE = '#brochure';

/** The hero's three headline options (the deck's); the page shows `?hero=1|2|3`, option 1 unless asked. */
export const heroTitles = [
  // the no-break spaces as deckHero.title's (content/deck.ts): three lines on a phone
  'A UG Program built for the\u00a0next generation of founders\u00a0&\u00a0business\u00a0leaders',
  'India’s first AI-proof UG Program for future founders & business leaders.',
  'A UG Program for future founders & business leaders, built on real-world exposure',
];

/** Proof bar, directly under the hero. */
export const proof = [
  { value: '44 LPA', label: 'Highest CTC at Scaler' },
  // PLACEHOLDER: the deck has "₹X Cr+"; the figure is the team's to supply
  { value: '₹X Cr+', label: 'Revenue from student startups' },
  { value: '12+', label: 'Global internships across US, Singapore, etc' },
  { value: '1,200+', label: 'Scaler hiring partners' },
];

export const vision = {
  eyebrow: 'The vision',
  title: 'Vision behind the programme.|Watch the launch film.',
  // PLACEHOLDER: the launch video is to come
  // PLACEHOLDER poster: the campus film's, until the launch video arrives
  poster: '/media/campus-film-poster.jpg',
  mediaLabel: 'Launch video: the vision behind the programme',
};

/** Slice A: the vision, on the /admission page's video band (AdmissionVideo), in the page's first green
 *  Tone. The deck gives the heading and "[Launch video]" only, so no line under the title. */
export const ugA_vision = {
  eyebrow: vision.eyebrow,
  title: vision.title,
  cta: 'Watch the launch video',
  video: {
    // PLACEHOLDER: SSB's "Program Overview" on YouTube until the UG launch video is out
    id: 'XLEGsivJZHM',
    title: vision.mediaLabel,
    // PLACEHOLDER poster: the campus film's
    image: vision.poster,
  },
};

/** Section 3, part 1: what Scaler students did before 20. `kicker` = venture · school. */
export type Outcome = { kicker: string; title: string; text: string; media?: string; mediaLabel: string };

export const outcomes = {
  eyebrow: 'Our proven outcomes · Scaler’s legacy of 11+ years in education',
  title: 'Scaler students didn’t settle for theory.|Here’s what they did instead, before 20.',
  bottomLine: 'Your first business starts in Year 1.',
  stories: [
    {
      kicker: 'Internship in San Francisco · SST',
      title: 'Founder’s office in Y Combinator backed startup in San Francisco',
      text: 'Naga Chaitanya got selected for an internship in Pocket, based out of US',
      media: '/media/san-francisco-golden-gate-1280.webp',
      mediaLabel: 'The Golden Gate Bridge, San Francisco',
    },
    {
      kicker: 'NeoSapiens · Scaler Innovation Lab',
      title: 'AI startup Funded on Shark Tank India',
      text: 'A Scaler Innovation Lab startup won funding on Shark Tank India for its AI-native wearable pendant.',
      mediaLabel: 'Photo: NeoSapiens on Shark Tank India',
    },
    {
      kicker: 'Dream Kit · SSB',
      title: '₹2 Cr Toy Brand · 12,000+ paying customers',
      text: 'Aashish US built a STEAM toy brand used across schools while working full-time at The Whole Truth.',
      media: '/media/built/dreamkit.webp',
      mediaLabel: 'Dream Kit’s STEAM toys',
    },
    {
      kicker: 'Percevia · SST',
      title: '₹25 Lakh Samsung Grant, in 2nd Year',
      text: 'Chosen from 20,000+ entries, Tushar is building AI glasses for the visually impaired.',
      mediaLabel: 'Photo: Tushar with Percevia’s AI glasses',
    },
    {
      kicker: 'First Student at Apple · SST',
      title: 'First Student at Apple, in 2nd Year',
      text: 'Krishna cracked Apple’s prestigious Apple Academy while still at SST.',
      mediaLabel: 'Photo: Krishna at Apple Academy',
    },
    {
      kicker: '₹2L/month Internship in Singapore · SST',
      title: '₹2L/month · Global internship in Singapore',
      text: 'Sourashish Sarkar landed a global internship in Singapore paying ₹2 lakh a month, in his 2nd year at SST.',
      media: '/media/singapore/marina-dusk.webp',
      mediaLabel: 'Marina Bay, Singapore',
    },
    {
      kicker: 'Gredo · SSB',
      title: '₹1 Cr+ ARR · Vending machines across Bengaluru',
      text: 'Sanskriti Deshmukh built a protein-food brand live on Swiggy and Zomato',
      media: '/media/built/gredo.webp',
      mediaLabel: 'Gredo’s meal boxes',
    },
    {
      kicker: 'Antimattr · Scaler Innovation Lab',
      title: 'Selected for Y Combinator · Backed by Nikhil Kamath’s WTFund',
      text: 'Built at Scaler Innovation Lab, Antimattr is building voice-first AI hardware',
      media: '/startups/antimattr.webp',
      mediaLabel: 'Antimattr',
    },
    {
      kicker: 'Trackaroo · SST',
      title: '₹25 Lakh Revenue · Clients Like Tata & Ather',
      text: 'Pratyush built a dealership management platform trusted by leading auto brands.',
      mediaLabel: 'Photo: Pratyush, Trackaroo',
    },
    {
      kicker: 'Product Intern at Fam · SST',
      title: 'PM Intern at YC-Backed Fam · 2 Crore+ Users',
      // PLACEHOLDER: the deck has "[Name]"
      text: '[Name] from Uttar Pradesh builds products used by millions.',
      mediaLabel: 'Photo: the PM intern at Fam',
    },
    {
      kicker: 'Investing at Avendus · SSB',
      title: 'Fresher → Investment Advisor, Avendus',
      text: 'Pranav Bagla stepped up to an investment advisory role after SSB.',
      mediaLabel: 'Photo: Pranav Bagla',
    },
    {
      kicker: 'Chaubaraa · SSB',
      title: '₹30L+ ARR',
      text: 'Three SSB students built a perfume brand inspired by familiar memories and emotions.',
      mediaLabel: 'Photo: Chaubaraa’s perfumes',
    },
    {
      kicker: 'Voice AI at 20 · SST',
      title: 'Backed by a Former JioHotstar Director',
      // PLACEHOLDER: the deck has "[Name]"
      text: '[Name] from Telangana is building a voice AI social concierge, two years after writing her first line of code.',
      mediaLabel: 'Photo: the founder of the voice AI concierge',
    },
    {
      kicker: 'Onlyfeet · SSB',
      title: '₹28L+ ARR',
      text: 'Mahnoor Z Mistry built a premium socks brand packaged in collectible cans for Gen Z.',
      mediaLabel: 'Photo: Onlyfeet’s socks in their cans',
    },
  ] satisfies Outcome[],
};

/** Section 3, part 2: the bento ("similar to SST career prospects"). */
export const careers = {
  title: 'Stellar Career Prospects.',
  sub: 'Internships from your first year. Offers before you graduate.',
  wide: {
    big: 'SSB’s founding cohort tripled its pay',
    line: '3.2x average salary hike, featured in The Times of India',
    tag: 'SSB PGP',
    media: '/media/cohort-group.webp',
    mediaAlt: 'SSB’s founding cohort on campus',
    logo: { src: '/logos/the-times-group.png', name: 'The Times of India' },
  },
  tall: {
    big: '₹44 LPA',
    line: 'Offered via PPO to an undergraduate, before placement season even opened',
    tag: 'SST',
    // PLACEHOLDER: the student's photo and video are to come
    mediaLabel: 'Student photo + “Watch Video”',
    watch: { label: 'Watch video', href: '#' },
  },
  small: [
    { big: '₹20.4L', line: 'Average CTC for SST’s first undergraduate batch', tag: 'SST' },
    { big: '100%', line: 'Internship placement across both SSB cohorts', tag: 'SSB PGP' },
    { big: '₹2L/month', line: 'Highest internship stipend, earned in 2nd year', tag: 'SST' },
    { big: '₹30.7L', line: 'Top 10% average CTC, SSB cohorts 1 & 2', tag: 'SSB PGP' },
    { big: '12+', line: 'Global internships Bali, Singapore, New York and Germany', tag: 'SST', flags: ['🇮🇩', '🇸🇬', '🇺🇸', '🇩🇪'] },
  ],
  recruitersTitle: 'Our recruiter network: Startups, MNCs & AI companies',
};

/** Section 4: pillars of the programme. */
export type PillarIcon = 'faculty' | 'build' | 'intern' | 'ai' | 'globe' | 'projects';
export const pillars = {
  eyebrow: 'Pillars of the programme',
  title: 'Graduate with 3 career pathways.|Scale your startup, grow your family business, or get placed at a top startup/ MNC.',
  items: [
    {
      icon: 'faculty',
      short: 'Faculty & peers',
      image: '/campus/class-fireside.webp',
      // the pillar's headline figure, and three real examples of it (all from the deck's own sections)
      stat: { value: '250+', label: 'hours with the people who build, run and fund companies' },
      examples: [
        { image: '/media/mittal-avatar.jpg', title: 'Anupam Mittal', text: 'Founder & CEO, Shaadi.com · Shark Tank India judge' },
        { image: '/media/shantanu-avatar.jpg', title: 'Shantanu Deshpande', text: 'Founder & CEO, Bombay Shaving Company' },
        { image: '/media/kiran-avatar.jpg', title: 'Kiran Shah', text: 'Founder, Go Zero' },
      ],
      title: 'World-class faculty, mentors & peers',
      line: '250+ hours with the people who build, run and fund companies',
      points: [
        'Curriculum built by Founders, CXOs & Industry leaders',
        'Professors from Stanford, Oxford, IIM & ISB',
        'A selective cohort, plus talented SST & PGP peers',
      ],
    },
    {
      icon: 'build',
      short: '4 real businesses',
      image: '/media/d2c-bazaar-800.webp',
      // the pillar's headline figure, and three real examples of it (all from the deck's own sections)
      stat: { value: '₹5 Cr', label: 'venture fund, with VC Demo Days in front of 50+ investors' },
      examples: [
        { image: '/deck/built/dream-kit.webp', title: 'Dream Kit', text: '₹2 Cr toy brand · 12,000+ paying customers' },
        { image: '/deck/built/gredo.webp', title: 'Gredo', text: '₹1 Cr+ ARR · vending machines across Bengaluru' },
        { image: '/deck/built/chaubaraa.webp', title: 'Chaubaraa', text: '₹30L+ ARR perfume brand' },
      ],
      title: 'Build 4 real businesses',
      line: 'A MicroSaaS tool, a D2C brand, a content channel and your own startup.',
      points: [
        '₹5 Cr venture fund & VC Demo Days with 50+ investors',
        'Access to Scaler Innovation Lab & SST tech co-founders',
        'Content Creator Lab to support your creator-preneur journey',
      ],
    },
    {
      icon: 'intern',
      short: 'Internships',
      image: 'https://images.unsplash.com/photo-1606857521015-7f9fcf423740?auto=format&fit=crop&w=1600&q=75',
      // the pillar's headline figure, and three real examples of it (all from the deck's own sections)
      stat: { value: '1,200+', label: 'hiring partners across MNCs & AI companies' },
      examples: [
        { image: '/ug/sst/krishna.webp', title: 'Apple', text: 'First student at Apple, in 2nd year' },
        { image: '/media/singapore/cbd-sunset.webp', title: 'Singapore', text: '₹2L/month global internship' },
        { image: 'https://images.unsplash.com/photo-1509017174183-0b7e0278f1ec?auto=format&fit=crop&w=400&q=75', title: 'Fam', text: 'PM intern at YC-backed Fam · 2 crore+ users' },
      ],
      title: 'Internships from Year 1',
      line: 'Work inside real companies from your first summer',
      points: [
        'Founder’s office & EIR roles at top Indian startups',
        '12+ global internships across Singapore, Dubai, etc',
        '1,200+ hiring partners across MNCs & AI companies',
      ],
    },
    {
      icon: 'ai',
      short: 'AI products',
      image: '/media/lab-build-1890.webp',
      // the pillar's headline figure, and three real examples of it (all from the deck's own sections)
      stat: { value: '500+', label: 'hours of applied AI, and 4+ shipped products' },
      examples: [
        { image: '/ug/sst/percevia.webp', title: 'Percevia', text: '₹25L Samsung grant for AI glasses' },
        { image: '/deck/built/gradesense.webp', title: 'Gradesense', text: 'AI that grades handwritten answers at scale' },
        { image: '/startups/xspecies-ai.webp', title: 'Xspecies AI', text: 'India’s first humanoid, incubated at the Innovation Lab' },
      ],
      title: 'Ship 4+ no-code AI products',
      line: 'Build AI agents that real businesses use',
      points: [
        '500+ hours of applied AI & 4+ shipped products',
        '1:1 mentorship from experts from Open AI, Meta, Google',
        '30+ tools & 3 hackathons with SST',
      ],
    },
    {
      icon: 'globe',
      short: 'Immersions',
      image: '/media/singapore/supertrees.webp',
      // the pillar's headline figure, and three real examples of it (all from the deck's own sections)
      stat: { value: '2+', label: 'global immersions, and 6+ visits across India' },
      examples: [
        { image: '/media/singapore/marina-dusk.webp', title: 'Singapore', text: 'Startup hub · Year 2' },
        { image: '/immersions/britannia.webp', title: 'Britannia', text: 'Walk the production line, from mixing to packing' },
        { image: '/immersions/akshayakalpa.webp', title: 'Akshayakalpa', text: 'Follow organic milk from farm to fridge' },
      ],
      title: 'Global & Pan-India Immersions',
      line: 'Study business on factory floors and in global hubs',
      points: [
        '2+ Global immersions at top schools across Singapore, Dubai, etc',
        '6+ Visits to India’s manufacturing hubs and headquarters',
        '4+ Winter Treks & cultural experiences across India',
      ],
    },
    {
      icon: 'projects',
      short: 'Live projects',
      image: '/live-projects/mokobara.jpg',
      // the pillar's headline figure, and three real examples of it (all from the deck's own sections)
      stat: { value: '4', label: 'live projects, presented to founders & leadership' },
      examples: [
        { image: '/live-projects/mokobara.jpg', title: 'Mokobara', text: 'APAC expansion plan for a ₹200 Cr luggage brand' },
        { image: '/live-projects/ajio.jpg', title: 'Ajio', text: 'Fix the drop-off between discovery and checkout' },
        { image: '/live-projects/practo.jpg', title: 'Practo', text: 'Grow healthcare transactions across care levels' },
      ],
      title: 'Live projects, including your family business',
      line: 'Solve real problems for real businesses',
      points: [
        'Companies like Mokobara, Ajio, Practo & Quenzy',
        'An optional Family Business track from Year 3',
        'Harvard Business School cases',
      ],
    },
  ] as { icon: PillarIcon; short: string; image: string; stat: { value: string; label: string }; examples: { image: string; title: string; text: string }[]; title: string; line: string; points: string[] }[],
};

/** Section 4 as the short overview (slice B, 2026-11-27, the stakeholders' ask: no photos, one card per
 *  pillar on `DeckCareerPrep`'s figure cards). Every pillar's title, line and three points are the
 *  deck's; the figure is lifted out of the line or a point (so it is said once, not twice), and the
 *  live projects' "4" is the deck's own chip (its pillar 4). The depth is the curriculum rail's. */
/** Section 4, the six pillars on the main page's photo stage (DeckGlobalImmersion with `id="pillars"`,
 *  2026-11-27): a pillar a stop, its photo the one the UG page's own pillar stage used (git 14ae735);
 *  the rail names each by its short name. */
export const ugB_pillars = {
  eyebrow: 'Pillars of the programme',
  title: 'Graduate with 3 career pathways.|Scale your startup, grow your family business, or get placed at a top startup/ MNC.',
  railLabel: 'The six pillars of the programme',
  days: [
    {
      label: 'Faculty & peers',
      chip: 'Pillar 01',
      place: '',
      title: 'World-class faculty, mentors & peers',
      // the deck's line is the figure
      stat: { value: '250+', label: 'hours with the people who build, run and fund companies' },
      points: [
        'Curriculum built by Founders, CXOs & Industry leaders',
        'Professors from Stanford, Oxford, IIM & ISB',
        'A selective cohort, plus talented SST & PGP peers',
      ],
      image: { src: '/campus/class-fireside.webp', alt: 'A fireside session with students in a Scaler classroom' },
    },
    {
      label: '4 real businesses',
      chip: 'Pillar 02',
      place: '',
      title: 'Build 4 real businesses',
      line: 'A MicroSaaS tool, a D2C brand, a content channel and your own startup.',
      stat: { value: '₹5 Cr', label: 'venture fund & VC Demo Days with 50+ investors' },
      points: ['Access to Scaler Innovation Lab & SST tech co-founders', 'Content Creator Lab to support your creator-preneur journey'],
      image: { src: '/media/d2c-bazaar-800.webp', alt: 'Students selling their own D2C brand at a market stall' },
    },
    {
      label: 'Internships',
      chip: 'Pillar 03',
      place: '',
      title: 'Internships from Year 1',
      line: 'Work inside real companies from your first summer',
      stat: { value: '1,200+', label: 'hiring partners across MNCs & AI companies' },
      points: ['Founder’s office & EIR roles at top Indian startups', '12+ global internships across Singapore, Dubai, etc'],
      // PLACEHOLDER: an Unsplash stand-in until the team's photo of an intern at work
      image: {
        src: 'https://images.unsplash.com/photo-1606857521015-7f9fcf423740?auto=format&fit=crop&w=1600&q=75',
        alt: 'A team at work around a table in an office',
      },
    },
    {
      label: 'AI products',
      chip: 'Pillar 04',
      place: '',
      title: 'Ship 4+ no-code AI products',
      line: 'Build AI agents that real businesses use',
      stat: { value: '500+', label: 'hours of applied AI & 4+ shipped products' },
      points: ['1:1 mentorship from experts from Open AI, Meta, Google', '30+ tools & 3 hackathons with SST'],
      image: { src: '/media/lab-build-1890.webp', alt: 'Students building a product at Scaler Innovation Lab' },
    },
    {
      label: 'Immersions',
      chip: 'Pillar 05',
      place: '',
      title: 'Global & Pan-India Immersions',
      line: 'Study business on factory floors and in global hubs',
      stat: { value: '2+', label: 'Global immersions at top schools across Singapore, Dubai, etc' },
      points: ['6+ Visits to India’s manufacturing hubs and headquarters', '4+ Winter Treks & cultural experiences across India'],
      image: { src: '/media/singapore/supertrees.webp', alt: 'The Supertrees at Gardens by the Bay, Singapore' },
    },
    {
      label: 'Live projects',
      chip: 'Pillar 06',
      place: '',
      title: 'Live projects, including your family business',
      line: 'Solve real problems for real businesses',
      stat: { value: '4', label: 'live projects, presented to founders & leadership' },
      points: ['Companies like Mokobara, Ajio, Practo & Quenzy', 'An optional Family Business track from Year 3', 'Harvard Business School cases'],
      image: { src: '/live-projects/mokobara.jpg', alt: 'Mokobara luggage, a live project brand' },
    },
  ],
};

/** Section 7: the curriculum, pillar by pillar. */
export type Tagged = { tag: string; title: string; text: string; media?: string; mediaLabel: string; /** object-position, to keep the face in the crop */ position?: string };

export const build = {
  eyebrow: 'Build real businesses',
  title: 'Learn business by running four of them.|Real customers, real revenue.',
  chips: [
    '₹5 Cr venture fund',
    'VC Demo Days with Peak XV, Tiger Global,& more',
    'SST students as tech co-founders',
    'Scaler Innovation Lab & Content Creator Lab',
  ],
  businesses: [
    { title: 'MicroSaaS Tool', text: 'Build an AI tool that small businesses pay for.' },
    { title: 'D2C Brand', text: 'Launch a brand and sell it through India’s festive rush.' },
    { title: 'Content Channel', text: 'Grow an audience that buys and brings in brand deals.' },
    { title: 'Your Own Startup', text: 'Turn your best idea into a funded company.' },
  ],
  // what backs the four businesses: the deck's chip strip, each as a card. The lines under each are
  // the deck's own, from its pillars section; the fund's is ours (DRAFT)
  backing: [
    // the lead tile: the figure large over a photo of a student showing their build (the Innovation
    // Lab's photo, again here until the team's own of a pitch arrives). The tag and the three steps
    // are ours (DRAFT), from the deck's chips: the fund, the Demo Days, the 50+ investors
    { kind: 'photo', feature: true, value: '₹5 Cr', tag: 'For student startups', title: 'Venture fund', text: 'Capital set aside to back the businesses students build.', image: '/media/lab-mentor-1400.webp', position: '72% 40%', steps: ['Build it in the programme', 'Pitch it at a VC Demo Day', 'Get backed from the fund'] },
    { kind: 'photo', title: 'VC Demo Days', text: 'Pitch to 50+ investors, with Peak XV, Tiger Global & more.', image: '/media/why-story-mittal-800.webp', logos: [{ src: '/logos/peakxv.svg', name: 'Peak XV' }] },
    { kind: 'photo', title: 'SST students as tech co-founders', text: 'Build with engineers from Scaler School of Technology.', image: '/media/lab-build-1890.webp' },
    { kind: 'photo', title: 'Scaler Innovation Lab & Content Creator Lab', text: 'A lab to build in, and a Creator Lab to support your creator-preneur journey.', image: '/media/lab-space-800.webp' },
  ] as { kind: 'figure' | 'photo'; feature?: boolean; tag?: string; position?: string; steps?: string[]; value?: string; title: string; text: string; image?: string; logos?: { src: string; name: string }[] }[],
  carouselTitle: 'Built by Scaler students',
  // DRAFT sub-line (ours)
  carouselSub: 'Eight ventures across the four businesses, from SST, SSB and the Scaler Innovation Lab.',
  carousel: [
    { tag: 'MicroSaaS · ₹25L revenue', title: 'Trackaroo', text: 'A dealership platform used by Tata and Ather', media: '/ug/sst/trackaroo.webp', position: '42% 30%', mediaLabel: 'Photo: Trackaroo' },
    { tag: 'D2C · ₹2 Cr', title: 'Dream Kit', text: 'A STEAM toy brand used by 12,000+ students', media: '/media/built/dreamkit.webp', mediaLabel: 'Dream Kit’s STEAM toys' },
    { tag: 'Content · 12.6M views', title: 'Tanisha Singhal', text: 'Tech events and resources, 13 brand deals', media: '/immersions/tanisha-singhal.webp', mediaLabel: 'Tanisha Singhal' },
    { tag: 'Startup · Y Combinator', title: 'Antimattr', text: 'Voice-first hardware, backed by WTFund', media: '/startups/antimattr.webp', mediaLabel: 'Antimattr' },
    { tag: 'MicroSaaS · ₹2L+ MRR', title: 'Ather Labs', text: 'A fintech startup built by Advith and Arsh', media: '/ug/sst/atherlabs.webp', mediaLabel: 'Photo: Advith and Arsh, Ather Labs' },
    { tag: 'D2C · ₹1 Cr+ ARR', title: 'Gredo', text: 'A protein brand live on Zomato and Swiggy', media: '/media/built/gredo.webp', mediaLabel: 'Gredo’s meal boxes' },
    { tag: 'Content · 11.2M views', title: 'Shubham Singh', text: 'Bollywood × Business', media: '/immersions/shubham-singh.webp', mediaLabel: 'Shubham Singh' },
    { tag: 'Startup · Shark Tank India', title: 'NeoSapiens', text: 'An AI-native wearable, funded by the Sharks', media: '/ug/sst/neosapiens.webp', position: '65% 30%', mediaLabel: 'Photo: NeoSapiens on Shark Tank India' },
  ] satisfies Tagged[],
};

export const ai = {
  eyebrow: 'Master AI for business',
  title: 'Ship 4+ AI products.|No coding background needed.',
  chips: ['500+ hours of applied AI', '30+ AI tools', '3 hackathons with SST', 'Mentors from OpenAI, Meta & Google'],
  sub: 'Build in Scaler’s Innovation Lab, home to startups selected for Y Combinator and funded on Shark Tank India.',
  productsTitle: 'The 4 products you’ll ship',
  // PLACEHOLDER: each card's product mockup image is to come
  products: [
    { title: 'WhatsApp Customer Assistant', text: 'answers queries and takes bookings for a local business', mediaLabel: 'Product mockup: WhatsApp Customer Assistant' },
    { title: 'AI Invoice & GST App', text: 'turns bill photos into GST invoices', mediaLabel: 'Product mockup: AI Invoice & GST App' },
    { title: 'AI Sales Agent', text: 'finds leads, writes outreach and books meetings', mediaLabel: 'Product mockup: AI Sales Agent' },
    { title: 'AI Voice Agent', text: 'calls customers in Hindi and English', mediaLabel: 'Product mockup: AI Voice Agent' },
  ],
  tools: ['ChatGPT', 'Claude', 'Gemini', 'Lovable', 'Cursor', 'n8n', 'Zapier', 'ElevenLabs', 'Sarvam AI', '+21'],
  carouselTitle: 'Built with AI at Scaler',
  // DRAFT sub-line (ours)
  carouselSub: 'What students and the Innovation Lab’s startups have shipped with AI.',
  carousel: [
    { tag: '₹25L Samsung grant', title: 'Percevia', text: 'AI glasses for the visually impaired', media: '/ug/sst/percevia.webp', position: '78% 30%', mediaLabel: 'Photo: Percevia’s AI glasses' },
    { tag: 'India’s first humanoid', title: 'Xspecies AI', text: 'Incubated at Scaler Innovation Lab', media: '/startups/xspecies-ai.webp', mediaLabel: 'xSpecies AI' },
    { tag: 'Real-time voice AI', title: 'Ninad AI', text: 'Speech that feels human', media: '/ug/sst/ninad.webp', mediaLabel: 'A voice AI demo at Scaler Innovation Lab' },
    { tag: 'Backed by an ex-JioHotstar Director', title: 'Voice AI concierge', text: 'Built by a 20-year-old student', media: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=900&q=75', mediaLabel: 'Photo: the voice AI concierge' },
    { tag: 'AI exam grading', title: 'Gradesense', text: 'Grades handwritten answers at scale', media: '/media/built/gradesense.webp', mediaLabel: 'Gradesense' },
    { tag: 'SIH 2025 winners', title: 'Team AntarDrishti', text: 'A solution chosen for national deployment', media: '/ug/sst/antardrishti.webp', mediaLabel: 'Photo: Team AntarDrishti at SIH 2025' },
  ] satisfies Tagged[],
};

export const immersionsUg = {
  eyebrow: 'Learn beyond the classroom',
  title: 'The best business lessons aren’t taught in a classroom.|Learn on the ground.',
  sub: 'Step onto factory floors, into dark stores and inside global HQs, and see how real companies make, sell and scale.',
  chips: ['6+ industry immersions', '2 global immersions', '1 every term'],
  globalTitle: 'Global Immersions · ~1 week, in Years 2 and 3',
  global: [
    { tag: 'Startup hub', title: 'Singapore (Year 2)', text: 'Meet founders, investors and global tech teams in Asia’s startup capital, then pitch to an industry jury.', media: '/media/singapore/marina-dusk.webp', mediaLabel: 'Marina Bay, Singapore' },
    { tag: 'Trade & capital', title: 'Dubai (Year 3 option)', text: 'Visit free zones and ports, and family groups that took Indian businesses global.', media: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=75', mediaLabel: 'Photo: Dubai' },
    { tag: 'Manufacturing', title: 'China (Year 3 option)', text: 'Walk the electronics markets and factories that supply the world.', media: 'https://images.unsplash.com/photo-1612919914128-48ac089b951d?auto=format&fit=crop&w=900&q=75', mediaLabel: 'Photo: an electronics market in China' },
    { tag: 'Emerging markets', title: 'Southeast Asia (Year 3 option)', text: 'See how the next billion consumers are being served, from Jakarta to Ho Chi Minh City.', media: 'https://images.unsplash.com/photo-1521019795854-14e15f600980?auto=format&fit=crop&w=900&q=75', mediaLabel: 'Photo: Jakarta or Ho Chi Minh City' },
  ] satisfies Tagged[],
  domesticTitle: 'Learn on the ground, across India.',
  // one per term; PLACEHOLDER photos and company logos to come
  domestic: [
    { tag: 'Term 1', title: 'Chickpet & SP Road, Bengaluru', text: 'Shadow a shopkeeper and see how India’s wholesale markets price, sell and give credit.', mediaLabel: 'Photo: Chickpet market, Bengaluru' },
    { tag: 'Term 2', title: 'Akshayakalpa', text: 'Follow organic milk from farm to fridge, and see how a farmer-first dairy built its brand.', mediaLabel: 'Photo: Akshayakalpa’s farm' },
    { tag: 'Term 3', title: 'Britannia', text: 'Walk the production line of one of India’s oldest FMCG brands, from mixing to packing.', mediaLabel: 'Photo: Britannia’s production line' },
    { tag: 'Term 4', title: 'Swiggy Instamart', text: 'Watch a 10-minute order get picked, packed and dispatched from a dark store.', mediaLabel: 'Photo: a Swiggy Instamart dark store' },
    { tag: 'Term 5', title: 'Akshaya Patra', text: 'See how one kitchen cooks lakhs of mid-day meals a day, on a tight budget.', mediaLabel: 'Photo: an Akshaya Patra kitchen' },
    { tag: 'Term 6', title: 'Surat Textile Houses', text: 'Step inside a family-run mill in India’s fabric capital, and see how the next generation is modernising it.', mediaLabel: 'Photo: a textile mill in Surat' },
  ] satisfies Tagged[],
};

export const liveProjectsUg = {
  eyebrow: 'Work on live projects',
  title: 'Solve real case studies by known companies',
  sub: 'Solve live business problems for leading brands and family businesses, then defend your recommendations to the people who run them.',
  chips: ['4 live projects', 'Harvard Business School cases', 'Present to founders & leadership', 'Family business projects'],
};

export const internshipsUg = {
  eyebrow: 'Internships from Year 1',
  title: 'Every student interns.|Work inside real companies from your first summer.',
  // the deck's five stat cards; a long unit is set small after its figure
  figures: [
    { value: '96%', label: 'Secured internships by 2nd year' },
    { value: '₹2L', unit: '/month', label: 'Highest internship stipend' },
    { value: '150+', label: 'Companies have hired our interns' },
    { value: '12', label: 'Global internships, from Bali to New York' },
    { value: '52%+', label: 'In Product & Founder’s Office roles' },
  ] as { value: string; unit?: string; label: string }[],
  // the deck's lines from the pillars section
  banner: {
    kicker: 'From Year 1 · India & abroad',
    title: 'Work inside real companies from your first summer.',
    points: ['Founder’s office & EIR roles at top Indian startups', '12+ global internships across Singapore, Dubai, etc', '1,200+ hiring partners across MNCs & AI companies'],
    image: 'https://images.unsplash.com/photo-1606857521015-7f9fcf423740?auto=format&fit=crop&w=1200&q=75',
    alt: 'A team at work in an office (stand-in photo)',
  },
  stats: [
    { value: '96%', label: 'Secured internships by 2nd year' },
    { value: '₹2L/month', label: 'Highest internship stipend' },
    { value: '150+', label: 'Companies have hired our interns' },
    { value: '12', label: 'Global internships, from Bali to New York' },
    { value: '52%+', label: 'In Product & Founder’s Office roles' },
  ],
  carouselTitle: 'Where Scaler students intern',
  // DRAFT sub-line (ours)
  carouselSub: 'From Apple to a founder’s office: internships SST and SSB students have landed.',
  // the highlights card beside the figures (the placement card's layout); its lines are the deck's,
  // from the pillars section
  highlight: {
    kicker: 'From Year 1',
    date: 'India & abroad',
    title: 'Work inside real companies from your first summer',
    byline: 'Founder’s office & EIR roles at top Indian startups',
    sub: '12+ global internships across Singapore, Dubai, etc, and 1,200+ hiring partners across MNCs & AI companies.',
    cta: 'Join the early waitlist',
    photo: { src: 'https://images.unsplash.com/photo-1606857521015-7f9fcf423740?auto=format&fit=crop&w=900&q=75', alt: 'A team at work in an office (stand-in photo)' },
  },
  carousel: [
    { tag: 'Apple', title: 'Krishna', text: 'Selected for Apple Academy in his 2nd year (SST)', media: '/ug/sst/krishna.webp', position: '73% 30%', mediaLabel: 'Photo: Krishna' },
    { tag: 'Razorpay', title: 'Sarosha Pais', text: 'Moved from HR into Partnerships (SSB)', media: 'https://images.unsplash.com/photo-1606857521015-7f9fcf423740?auto=format&fit=crop&w=900&q=75', mediaLabel: 'Photo: Sarosha Pais' },
    { tag: 'Singapore', title: 'Sourashish Sarkar', text: 'Interning in Singapore at ₹2L/month (SST)', media: '/ug/sst/sourashish.webp', position: '50% 35%', mediaLabel: 'Photo: Sourashish Sarkar' },
    { tag: 'The Whole Truth', title: 'Aashish US', text: 'Founder to Brand Marketing (SSB)', media: 'https://images.unsplash.com/photo-1782861826337-e136b28b98ea?auto=format&fit=crop&w=900&q=75', mediaLabel: 'Aashish US' },
    { tag: 'Fam (YC-backed)', title: 'Shruti', text: 'PM intern on products used by 2 crore+ people (SST)', media: 'https://images.unsplash.com/photo-1509017174183-0b7e0278f1ec?auto=format&fit=crop&w=900&q=75', mediaLabel: 'Photo: Shruti' },
    { tag: 'Pync', title: 'Akarsh Sharma', text: 'Data Analyst at Uber to Founder’s Office (SSB)', media: 'https://images.unsplash.com/photo-1484788984921-03950022c9ef?auto=format&fit=crop&w=900&q=75', mediaLabel: 'Photo: Akarsh Sharma' },
    { tag: '2 internships at once', title: 'Om', text: 'Cracked 2 internships in his 2nd year (SST)', media: '/ug/sst/om.webp', position: '75% 30%', mediaLabel: 'Photo: Om' },
    { tag: 'Vincere Partners', title: 'Yukthi N Hanji', text: 'Data Management to Investment Banking (SSB)', media: 'https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?auto=format&fit=crop&w=900&q=75', mediaLabel: 'Photo: Yukthi N Hanji' },
    { tag: 'SpotDraft', title: 'Chandana Mendan', text: 'Software Engineer to Associate Product Manager (SSB)', media: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=900&q=75', mediaLabel: 'Photo: Chandana Mendan' },
  ] satisfies Tagged[],
};

/* ── Slice C (section 7, the five pillars) on the main page's own USP sections ─────────────────────── */

/** Pillar 1, DeckBusinessSection: the four businesses, each led by the photo of the first venture the
 *  deck's "Built by Scaler students" carousel files under it (Trackaroo, Dream Kit, Tanisha Singhal,
 *  Antimattr; no videos, so no play button), the two ventures named in the proof panel. */
const ventures = (cat: string) =>
  build.carousel.filter((v) => v.tag.startsWith(cat)).map((v) => `${v.title} · ${v.tag.split(' · ')[1]}: ${v.text.charAt(0).toLowerCase()}${v.text.slice(1)}`);
export const ugC_business = {
  eyebrow: build.eyebrow,
  title: build.title,
  cards: build.businesses.map((b, i) => {
    const lead = build.carousel.find((v) => v.tag.startsWith(['MicroSaaS', 'D2C', 'Content', 'Startup'][i]));
    return {
    label: b.title,
    image: lead?.media,
    position: lead && 'position' in lead ? lead.position : undefined,
    points: [b.text],
    proof: { tag: build.carouselTitle, text: ventures(['MicroSaaS', 'D2C', 'Content', 'Startup'][i]) },
    };
  }),
};

/** Pillar 1, DeckBusinessFacts: the deck's chip strip as the main page's photo cards (`build.backing`'s
 *  photos), the fund first, its figure over the title and the card lifted. */
const backing = (title: string) => build.backing.find((b) => b.title === title);
export const ugC_backing = {
  title: 'Backed at every step',
  items: [
    // DRAFT line (ours), from the deck's chips: the fund, the Demo Days
    { value: '₹5 Cr', title: 'Venture fund', text: 'For student startups: build it in the programme, pitch it at a VC Demo Day, get backed from the fund.', feature: true, image: backing('Venture fund')?.image, position: backing('Venture fund')?.position },
    { title: 'VC Demo Days', text: 'Pitch to 50+ investors, with Peak XV, Tiger Global & more.', image: backing('VC Demo Days')?.image },
    { title: 'SST students as tech co-founders', text: 'Build with engineers from Scaler School of Technology.', image: backing('SST students as tech co-founders')?.image },
    { title: 'Scaler Innovation Lab & Content Creator Lab', text: 'A lab to build in, and a Creator Lab to support your creator-preneur journey.', image: backing('Scaler Innovation Lab & Content Creator Lab')?.image },
  ],
};

/** Pillar 2, DeckAiProductsSection `built`: the deck's "Built with AI at Scaler", as photo cards (the
 *  voice AI concierge's is an Unsplash stand-in, PLACEHOLDER). */
export const ugC_aiBuilt = {
  title: ai.carouselTitle,
  items: ai.carousel.map((v) => ({ tag: v.tag, title: v.title, text: v.text, image: v.media, position: 'position' in v ? v.position : undefined })),
};

/** Pillar 3, DeckGlobalImmersion (its main-page layout, a section after the domestic immersions): the four destinations as the stage's stops. The photos:
 *  Singapore the site's own (Wikimedia, CREDITS.md); Dubai, China and Southeast Asia Unsplash stand-ins. */
export const ugC_global = {
  title: 'Global Immersions',
  titleTail: '~1 week, in Years 2 and 3',
  railLabel: 'Global immersions, by destination',
  days: immersionsUg.global.map((g) => {
    const [place, when] = g.title.replace(')', '').split(' (');
    return {
      label: place,
      title: g.tag.charAt(0) + g.tag.slice(1).toLowerCase(),
      place,
      chip: when,
      line: g.text,
      image: { src: g.media ?? '', alt: g.mediaLabel.replace(/^Photo: /, ''), position: '50% 50%' },
    };
  }),
};

/** Pillar 5, InternshipSection: the header and "Where Scaler students intern", as photo cards. Krishna,
 *  Sourashish and Om are the students' own photos; the rest are Unsplash scenes of the company or role
 *  (no one's face), PLACEHOLDER until the students' own. */
export const ugC_intern = {
  head: { eyebrow: internshipsUg.eyebrow, title: 'Every student interns.|From your first summer.', sub: 'Work inside real companies, from startups to MNCs.' },
  people: {
    title: internshipsUg.carouselTitle,
    items: internshipsUg.carousel.map((p) => ({
      tag: p.tag,
      title: p.title,
      text: p.text,
      photo: p.media,
      position: p.position,
    })),
  },
};

/** Section 9: "Borrow available videos from SSB and SST (non tech)". PLACEHOLDER: the videos are to be picked. */
export const students = {
  eyebrow: 'Student voices',
  title: 'Hear from our students.|From the Scaler ecosystem.',
  videos: [
    { name: 'SSB student story', mediaLabel: 'Video: an SSB student’s story' },
    { name: 'SST student story', mediaLabel: 'Video: an SST student’s story' },
    { name: 'SSB student story', mediaLabel: 'Video: an SSB student’s story' },
    { name: 'SST student story', mediaLabel: 'Video: an SST student’s story' },
  ],
};

/** Section 10: eligibility and the admission process. */
export const admissionsUg = {
  eyebrow: 'Admissions',
  title: 'Eligibility, admission process,',
  titleTail: 'fee and scholarships.',
  eligibility: [
    {
      title: 'Education',
      text: 'Currently in Class XII or passed Class XII in 2026, with a minimum of 60% from a recognised board (CBSE, ISC, state boards, IB, IGCSE or equivalent). Open to all streams.',
    },
    {
      title: 'Profile-Based Evaluation',
      text: 'We evaluate your academics, SSAT score, extracurricular achievements and leadership, along with your motivation to build.',
    },
  ],
  steps: [
    { title: 'Information Session', text: 'Attend a mandatory 30-minute live session covering the programme, fees and scholarships.' },
    { title: 'Scholarship & Aptitude Test', text: 'Take the 70-minute online SSAT, which assesses admission and scholarship eligibility.' },
    { title: 'Application Online', text: 'Submit your application with academic records, achievements and a video essay and pay the application fee.' },
    { title: 'Interview Rounds', text: 'Shortlisted candidates appear for an online interview, followed by a case interview with senior leadership.' },
    { title: 'Offer & Acceptance', text: 'Receive your decision, then confirm your seat within 10 days of the offer.' },
  ],
  // PLACEHOLDER href: the Admission & Fees page
  more: { label: 'More about fees & scholarships', href: '#admission-fees' },
  apply: { label: 'Join the early waitlist', href: WAITLIST },
  brochure: { label: 'Download Brochure', href: BROCHURE },
};

/**
 * Section 11: the FAQ. DRAFT: the deck's section is empty, so these questions are ours, answered
 * only with what the deck says elsewhere. For the team to replace.
 */
export const faqsUg = [
  {
    question: 'Who can apply to the UG programme?',
    answer:
      'Students currently in Class XII, or who passed Class XII in 2026, with a minimum of 60% from a recognised board (CBSE, ISC, state boards, IB, IGCSE or equivalent). It is open to all streams.',
  },
  {
    question: 'How long is the programme, and where is it held?',
    answer: '4 years, including internships and study abroad, on a new-age campus in Bangalore, India’s Silicon Valley.',
  },
  {
    question: 'How many seats are there?',
    answer: 'Only 100, so you learn with a selective, highly talented peer group, alongside SST and PGP students.',
  },
  {
    question: 'Do I need a coding background for the AI curriculum?',
    answer:
      'No. You ship 4+ AI products with no-code tools across 500+ hours of applied AI, with mentors from OpenAI, Meta and Google.',
  },
  {
    question: 'What does the admission process involve?',
    answer:
      'Five steps: a 30-minute information session, the 70-minute online SSAT, your online application with a video essay, the interview rounds, then your offer, to be accepted within 10 days.',
  },
  {
    question: 'When do internships start?',
    answer: 'From Year 1. Students work inside real companies from their first summer, in India and abroad.',
  },
];

/**
 * Section 10 on the main page's admissions (AdmissionsV4 parts="top", slice D, 2026-11-27): the
 * eligibility at the left with the waitlist, the five steps at the right. The deck names no fee, so
 * no fee table: the link to the Admission & Fees page carries fees and scholarships. The scholarship
 * fields are the main page's, unused here (no scholarships part).
 */
export const ugD_admissions: AdmissionsContent = {
  ...admissionsV4,
  eyebrow: admissionsUg.eyebrow,
  title: admissionsUg.title,
  titleTail: admissionsUg.titleTail,
  lede: 'Five steps, from an information session to your offer. Only 100 seats.',
  eligibilityTitle: 'Eligibility',
  eligibility: admissionsUg.eligibility,
  steps: admissionsUg.steps,
  fastTrack: undefined,
  intakes: [],
  apply: admissionsUg.apply,
  advisor: admissionsUg.more,
};
