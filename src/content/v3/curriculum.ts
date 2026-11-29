import { img, V3_ID, type V3Image } from './types';

/** A brand's mark (a transparent file in `public/`), shown instead of its written name. */
export type V3CurLogo = {
  readonly name: string;
  readonly src: string;
  /** The mark's size (its intrinsic size, or the part of the file to show, with `view`). */
  readonly width: number;
  readonly height: number;
  /** A file with blank canvas around the mark: shown cropped to width × height, at this object-position. */
  readonly view?: string;
};
const mark = (name: string, src: string, width: number, height: number, view?: string): V3CurLogo => ({
  name,
  src,
  width,
  height,
  view,
});

/** One card in a chapter's row: tag (Eyebrow), title, line (Body), the photo or null, the brand's mark. */
export type V3CurItem = {
  readonly tag?: string;
  readonly title: string;
  readonly text: string;
  readonly image: V3Image | null;
  readonly logo?: V3CurLogo;
};

/**
 * Curriculum: the PDF's Section 7, all of it, in the PDF's order (Pillar 1 to 5): Build 4 real businesses,
 * Ship 4+ AI products, Immersions, Live projects, Internships from Year 1. Each chapter: `anchor` (its
 * element id, the chapter nav's target), `nav` (the nav's label), Eyebrow, h3, the PDF's subhead (`lead`)
 * where it has one, the chip strip, then its rows (each with the PDF's own title where it has one).
 * Images and logos: repo files only (V1's Unsplash stand-ins are not carried over: `image: null`, and the
 * card shows the brand's mark, or its name, on a forest tile). Copy: the PDF's, tidied (no full stops,
 * sentence case); nothing added.
 */
export const v3Curriculum = {
  id: V3_ID.curriculum,
  /** The PDF's name for Section 7; the section carries no headline of its own (Pillars, above, has it). */
  eyebrow: 'Curriculum',

  /* ── Pillar 1 · Build 4 real businesses ────────────────────────────────────────────────────────── */
  business: {
    anchor: 'curriculum-business',
    nav: 'Build 4 real businesses',
    eyebrow: 'Build real businesses',
    title: 'Learn business by running four of them',
    chips: [
      '₹5 Cr venture fund',
      'VC Demo Days with Peak XV, Tiger Global & more',
      'SST students as tech co-founders',
      'Scaler Innovation Lab & Content Creator Lab',
    ],
    /** The four businesses (the PDF's 2 × 2), as a row of text tiles. */
    businesses: [
      { title: 'MicroSaaS tool', text: 'Build an AI tool that small businesses pay for' },
      { title: 'D2C brand', text: 'Launch a brand and sell it through India’s festive rush' },
      { title: 'Content channel', text: 'Grow an audience that buys and brings in brand deals' },
      { title: 'Your own startup', text: 'Turn your best idea into a funded company' },
    ],
    /** "Built by Scaler students": the four categories once, then all four again (the PDF's order). */
    built: {
      label: 'Built by Scaler students',
      items: [
        {
          tag: 'MicroSaaS · ₹25L revenue',
          title: 'Trackaroo',
          text: 'A dealership platform used by Tata and Ather',
          image: img('/ug/sst/trackaroo.webp', 'Pratyush, Trackaroo', 1012, 604, '42% 30%'),
        },
        {
          tag: 'D2C · ₹2 Cr',
          title: 'Dream Kit',
          text: 'A STEAM toy brand used by 12,000+ students',
          image: img('/media/built/dreamkit.webp', 'Dream Kit’s STEAM toys', 1600, 1066),
        },
        {
          tag: 'Content · 12.6M views',
          title: 'Tanisha Singhal',
          text: 'Tech events and resources, 13 brand deals',
          image: img('/immersions/tanisha-singhal.webp', 'Tanisha Singhal', 702, 750, '50% 25%'),
        },
        {
          tag: 'Startup · Y Combinator',
          title: 'Antimattr',
          text: 'Voice-first hardware, backed by WTFund',
          image: img('/startups/antimattr.webp', 'Antimattr', 1133, 542),
        },
        {
          tag: 'MicroSaaS · ₹2L+ MRR',
          title: 'Ather Labs',
          text: 'A fintech startup built by Advith and Arsh',
          image: img('/ug/sst/atherlabs.webp', 'Advith and Arsh, Ather Labs', 984, 508, '50% 35%'),
        },
        {
          tag: 'D2C · ₹1 Cr+ ARR',
          title: 'Gredo',
          text: 'A protein brand live on Zomato and Swiggy',
          image: img(
            '/deck/built/gredo.webp',
            'Gredo’s founders beside their protein vending machine',
            800,
            1000,
            '50% 35%',
          ),
        },
        {
          tag: 'Content · 11.2M views',
          title: 'Shubham Singh',
          text: 'Bollywood × Business',
          image: img('/immersions/shubham-singh.webp', 'Shubham Singh', 702, 750, '50% 25%'),
        },
        {
          tag: 'Startup · Shark Tank India',
          title: 'NeoSapiens',
          text: 'An AI-native wearable, funded by the Sharks',
          image: img('/ug/sst/neosapiens.webp', 'NeoSapiens on Shark Tank India', 561, 316, '65% 30%'),
          logo: mark('NeoSapiens', '/internship/logos/neosapien.png', 462, 90),
        },
      ] satisfies readonly V3CurItem[],
    },
  },

  /* ── Pillar 2 · Ship 4+ AI products ────────────────────────────────────────────────────────────── */
  ai: {
    anchor: 'curriculum-ai',
    nav: 'Ship 4+ AI products',
    eyebrow: 'Master AI for business',
    title: 'Ship 4+ AI products. No coding background needed',
    lead: 'Build in Scaler’s Innovation Lab, home to startups selected for Y Combinator and funded on Shark Tank India',
    chips: [
      '500+ hours of applied AI',
      '30+ AI tools',
      '3 hackathons with SST',
      'Mentors from OpenAI, Meta & Google',
    ],
    // PLACEHOLDER images: the site's phone mock-ups of other apps, until each product's own mockup arrives
    products: [
      {
        title: 'WhatsApp customer assistant',
        text: 'Answers queries and takes bookings for a local business',
        image: img(
          '/deck/products/language.webp',
          'WhatsApp customer assistant, an app on a phone',
          1200,
          750,
        ),
      },
      {
        title: 'AI invoice & GST app',
        text: 'Turns bill photos into GST invoices',
        image: img('/deck/products/expense.webp', 'AI invoice & GST app, an app on a phone', 1200, 750),
      },
      {
        title: 'AI sales agent',
        text: 'Finds leads, writes outreach and books meetings',
        image: img('/deck/products/negotiation.webp', 'AI sales agent, an app on a phone', 1200, 750),
      },
      {
        title: 'AI voice agent',
        text: 'Calls customers in Hindi and English',
        image: img('/deck/products/interview.webp', 'AI voice agent, an app on a phone', 1200, 750),
      },
    ] satisfies readonly V3CurItem[],
    /** The PDF's logo strip. Marks from V1's vendored set (`TOOL_LOGOS`); Sarvam AI has none (its name). */
    tools: ['ChatGPT', 'Claude', 'Gemini', 'Lovable', 'Cursor', 'n8n', 'Zapier', 'ElevenLabs', 'Sarvam AI'],
    toolsMore: '+21',
    journey: {
      label: 'Your AI journey',
      steps: [
        { when: 'Term 1', name: 'AI foundations & no-code automation' },
        { when: 'Term 2', name: 'AI for marketing & customer research' },
        { when: 'Term 3', name: 'AI for finance & operations' },
        { when: 'Term 4', name: 'AI for content, storytelling & pitching' },
        { when: 'Term 5', name: 'AI agents for sales & growth' },
        { when: 'Term 6', name: 'AI strategy, costs & responsible use' },
        { when: 'Year 4', name: 'Voice & multimodal AI' },
      ],
    },
    built: {
      label: 'Built with AI at Scaler',
      // PLACEHOLDER: no photo yet of the voice AI concierge or its founder
      items: [
        {
          tag: '₹25L Samsung grant',
          title: 'Percevia',
          text: 'AI glasses for the visually impaired',
          image: img('/ug/sst/percevia.webp', 'Tushar with Percevia’s AI glasses', 1920, 1080, '100% 30%'),
        },
        {
          tag: 'India’s first humanoid',
          title: 'Xspecies AI',
          text: 'Incubated at Scaler Innovation Lab',
          image: img('/startups/xspecies-ai.webp', 'Xspecies AI', 1133, 542),
        },
        {
          tag: 'Real-time voice AI',
          title: 'Ninad AI',
          text: 'Speech that feels human',
          image: img('/ug/sst/ninad.webp', 'A voice AI demo at Scaler Innovation Lab', 3687, 2049),
        },
        {
          tag: 'Backed by an ex-JioHotstar Director',
          title: 'Voice AI concierge',
          text: 'Built by a 20-year-old student',
          image: null,
        },
        {
          tag: 'AI exam grading',
          title: 'Gradesense',
          text: 'Grades handwritten answers at scale',
          image: img(
            '/deck/built/gradesense.webp',
            'Ayush Poojary pitching Gradesense at SSB',
            640,
            800,
            '50% 30%',
          ),
        },
        {
          tag: 'SIH 2025 winners',
          title: 'Team AntarDrishti',
          text: 'A solution chosen for national deployment',
          image: img('/ug/sst/antardrishti.webp', 'Team AntarDrishti at SIH 2025', 978, 573),
        },
      ] satisfies readonly V3CurItem[],
    },
  },

  /* ── Pillar 3 · Immersions ─────────────────────────────────────────────────────────────────────── */
  immersions: {
    anchor: 'curriculum-immersions',
    nav: 'Immersions',
    eyebrow: 'Learn beyond the classroom',
    title: 'The best business lessons aren’t taught in a classroom',
    lead: 'Step onto factory floors, into dark stores and inside global HQs, and see how real companies make, sell and scale',
    chips: ['6+ industry immersions', '2 global immersions', '1 every term'],
    // PLACEHOLDER: photos for Dubai, China, Southeast Asia, and Terms 1, 4, 5 and 6 are to come;
    // Akshayakalpa and Britannia's lines and photos to confirm with the team. Their logo files
    // (logos/akshayakalpa.webp, logos/britannia.webp) fill solid in one colour, so they're left out
    global: {
      label: 'Global Immersions · ~1 week, in Years 2 and 3',
      items: [
        {
          tag: 'Startup hub · Year 2',
          title: 'Singapore',
          text: 'Meet founders, investors and global tech teams in Asia’s startup capital, then pitch to an industry jury',
          image: img('/media/singapore/marina-dusk.webp', 'Marina Bay, Singapore, at dusk', 1920, 723),
        },
        {
          tag: 'Trade & capital · Year 3 option',
          title: 'Dubai',
          text: 'Visit free zones and ports, and family groups that took Indian businesses global',
          image: null,
        },
        {
          tag: 'Manufacturing · Year 3 option',
          title: 'China',
          text: 'Walk the electronics markets and factories that supply the world',
          image: null,
        },
        {
          tag: 'Emerging markets · Year 3 option',
          title: 'Southeast Asia',
          text: 'See how the next billion consumers are being served, from Jakarta to Ho Chi Minh City',
          image: null,
        },
      ] satisfies readonly V3CurItem[],
    },
    domestic: {
      label: 'Learn on the ground, across India',
      items: [
        {
          tag: 'Term 1',
          title: 'Chickpet & SP Road, Bengaluru',
          text: 'Shadow a shopkeeper and see how India’s wholesale markets price, sell and give credit',
          image: null,
        },
        {
          tag: 'Term 2',
          title: 'Akshayakalpa',
          text: 'Follow organic milk from farm to fridge, and see how a farmer-first dairy built its brand',
          image: img('/immersions/akshayakalpa.webp', 'Akshayakalpa’s farm', 1200, 600, '35% 50%'),
        },
        {
          tag: 'Term 3',
          title: 'Britannia',
          text: 'Walk the production line of one of India’s oldest FMCG brands, from mixing to packing',
          image: img(
            '/immersions/britannia.webp',
            'A Britannia biscuit production line',
            1200,
            675,
            '50% 55%',
          ),
        },
        {
          tag: 'Term 4',
          title: 'Swiggy Instamart',
          text: 'Watch a 10-minute order get picked, packed and dispatched from a dark store',
          image: null,
          logo: mark('Swiggy', '/logos/swiggy.svg', 160, 49),
        },
        {
          tag: 'Term 5',
          title: 'Akshaya Patra',
          text: 'See how one kitchen cooks lakhs of mid-day meals a day, on a tight budget',
          image: null,
        },
        {
          tag: 'Term 6',
          title: 'Surat textile houses',
          text: 'Step inside a family-run mill in India’s fabric capital, and see how the next generation is modernising it',
          image: null,
        },
      ] satisfies readonly V3CurItem[],
    },
  },

  /* ── Pillar 4 · Live consulting projects ───────────────────────────────────────────────────────── */
  projects: {
    anchor: 'curriculum-projects',
    nav: 'Live projects',
    eyebrow: 'Work on live projects',
    title: 'Solve real case studies by known companies',
    lead: 'Solve live business problems for leading brands and family businesses, then defend your recommendations to the people who run them',
    chips: [
      '4 live projects',
      'Harvard Business School cases',
      'Present to founders & leadership',
      'Family business projects',
    ],
    // The photos are V1's generated still lifes (no people, no brand marks), stand-ins until brand imagery
    // is supplied; the family business card stands on the StockGro still life, as on V1. The brand's mark
    // takes the title's place where the repo has one (Quenzy has none).
    items: [
      {
        tag: 'International expansion',
        title: 'Mokobara',
        text: 'Design the APAC expansion plan for a ₹200 Cr luggage brand',
        image: img('/live-projects/mokobara.jpg', 'A still life for the Mokobara brief', 900, 1200),
        logo: mark('Mokobara', '/logos/live/mokobara.svg', 255, 57),
      },
      {
        tag: 'Conversion',
        title: 'Ajio',
        text: 'Find where shoppers drop off between discovery and checkout, and fix it',
        image: img('/live-projects/ajio.jpg', 'A still life for the Ajio brief', 900, 1200),
        // the file (87 × 16) has 20px of blank canvas left of the mark and 20 right: show the mark (47 × 16)
        logo: mark('Ajio', '/logos/live/ajio.svg', 47, 16, '49% 50%'),
      },
      {
        tag: 'Healthcare growth',
        title: 'Practo',
        text: 'Grow healthcare transactions across primary, secondary and tertiary care',
        image: img('/live-projects/practo.jpg', 'A still life for the Practo brief', 900, 1200),
        logo: mark('Practo', '/logos/live/practo.svg', 516, 118),
      },
      {
        tag: 'Go-to-market',
        title: 'Quenzy',
        text: 'Find product-market fit and plan the launch for an emerging brand',
        image: img('/live-projects/quenzy.jpg', 'A still life for the Quenzy brief', 900, 1200),
      },
      {
        tag: 'App launch',
        title: 'Meolaa',
        text: 'Build the roadmap for launching a new consumer app',
        image: img('/live-projects/meolaa.jpg', 'A still life for the Meolaa brief', 900, 1200),
        logo: mark('Meolaa', '/logos/live/meolaa.png', 1115, 224),
      },
      {
        tag: 'Family business',
        title: 'Your family’s business',
        text: 'Diagnose the business and build its digital, export or AI growth plan',
        image: img('/live-projects/stockgro.jpg', 'A still life for the family business brief', 900, 1200),
      },
    ] satisfies readonly V3CurItem[],
  },

  /* ── Pillar 5 · Internships from Year 1 ────────────────────────────────────────────────────────── */
  internships: {
    anchor: 'curriculum-internships',
    nav: 'Internships from Year 1',
    eyebrow: 'Internships from Year 1',
    title: 'Every student interns',
    /** The PDF's five stat cards. */
    stats: [
      { value: '96%', label: 'Secured internships by 2nd year' },
      { value: '₹2L/month', label: 'Highest internship stipend' },
      { value: '150+', label: 'Companies have hired our interns' },
      { value: '12', label: 'Global internships, from Bali to New York' },
      { value: '52%+', label: 'In Product & Founder’s Office roles' },
    ],
    /**
     * "Where Scaler students intern": the SSB internship pivots alternating with SST stories (the PDF's
     * order). The tag is the internship company (its mark where the repo has one); `school` is the PDF's
     * "(SST)" / "(SSB)". Photos only where the repo has the student's own; Aashish's is Dream Kit's
     * founders' photo. No photo: the company's mark, or its name, on the forest tile.
     */
    people: {
      label: 'Where Scaler students intern',
      items: [
        {
          tag: 'Apple',
          title: 'Krishna',
          school: 'SST',
          text: 'Selected for Apple Academy in his 2nd year',
          image: img('/ug/sst/krishna.webp', 'Krishna', 715, 403, '73% 30%'),
        },
        {
          tag: 'Razorpay',
          title: 'Sarosha Pais',
          school: 'SSB',
          text: 'Moved from HR into Partnerships',
          image: null,
          logo: mark('Razorpay', '/internship/logos/razorpay.png', 365, 77),
        },
        {
          tag: 'Singapore',
          title: 'Sourashish Sarkar',
          school: 'SST',
          text: 'Interning in Singapore at ₹2L/month',
          image: img('/ug/sst/sourashish.webp', 'Sourashish Sarkar', 339, 369, '50% 35%'),
        },
        {
          tag: 'The Whole Truth',
          title: 'Aashish US',
          school: 'SSB',
          text: 'Founder to Brand Marketing',
          image: img(
            '/deck/built/dream-kit.webp',
            'Aashish US and Dream Kit’s founders showing Anupam Mittal their Boombox Speaker kit',
            800,
            1000,
          ),
          logo: mark('The Whole Truth', '/logos/marks/wholetruth.svg', 616, 333),
        },
        {
          tag: 'Fam (YC-backed)',
          title: 'Shruti',
          school: 'SST',
          text: 'PM intern on products used by 2 crore+ people',
          image: null,
        },
        {
          tag: 'Pync',
          title: 'Akarsh Sharma',
          school: 'SSB',
          text: 'Data Analyst at Uber to Founder’s Office',
          image: null,
          // Pync's file (internship/marks/pync.png) is a small 'p' on a wide transparent canvas: its name instead
        },
        {
          tag: '2 internships at once',
          title: 'Om',
          school: 'SST',
          text: 'Cracked 2 internships in his 2nd year',
          image: img('/ug/sst/om.webp', 'Om', 716, 403, '75% 30%'),
        },
        {
          tag: 'Vincere Partners',
          title: 'Yukthi N Hanji',
          school: 'SSB',
          text: 'Data Management to Investment Banking',
          image: null,
        },
        {
          tag: 'SpotDraft',
          title: 'Chandana Mendan',
          school: 'SSB',
          text: 'Software Engineer to Associate Product Manager',
          image: null,
          logo: mark('SpotDraft', '/internship/logos/spotdraft.png', 358, 87),
        },
      ] satisfies readonly (V3CurItem & { readonly school: string })[],
    },
  },
} as const;
