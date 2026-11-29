import { img, V3_HREF, V3_ID } from './types';

/**
 * Hero (PDF Section 1). The film, the headline, one line, two actions, and one band along the film's
 * bottom edge: "Built by 100+ industry leaders from" with the logos, and "Backed by" (round 3). The
 * boxes are in Glance; the proof bar is in Careers.
 */
export const v3Hero = {
  id: V3_ID.hero,
  /** The PDF's three headline options; `?hero=2|3` picks the others (option 1 by default). */
  titles: [
    'A UG Programme built for the next generation of founders & business leaders',
    'India’s first AI-proof UG Programme for future founders & business leaders',
    'A UG Programme for future founders & business leaders, built on real-world exposure',
  ],
  /** The PDF's three pills, set as pills under the headline (2026-11-29, the user's ask: give them weight) */
  points: ['Learn by building businesses', 'Taught by CXOs & founders', 'AI-proof curriculum'],
  primaryCta: { label: 'Join the early waitlist', href: V3_HREF.waitlist },
  secondaryCta: { label: 'Download brochure', href: V3_HREF.brochure },
  leaders: {
    label: 'Built by 100+ industry leaders from',
    /** Wordmarks from public/logos (SVG where it is transparent; the fold PNGs for Colgate and Airtel,
     *  whose SVGs carry a filled box); intrinsic sizes for the aspect ratio; `ink`, where the mark's ink
     *  sits in its file (measured), so every mark is sized to one visual weight (V3Logos' inkStyle). */
    logos: [
      {
        name: 'BCG',
        src: '/logos/bcg.svg',
        width: 74,
        height: 31,
        ink: [0.007, 0.016, 0.993, 0.984],
        weight: 0.95,
      },
      { name: 'ISB', src: '/logos/isb.png', width: 502, height: 199, ink: [0, 0, 1, 1] },
      {
        name: 'IIM Ahmedabad',
        src: '/logos/iima.svg',
        width: 1612,
        height: 234,
        ink: [0, 0, 1, 0.996],
        weight: 1.25,
      },
      {
        name: 'McKinsey & Company',
        src: '/logos/mckinsey.svg',
        width: 367,
        height: 52,
        ink: [0.033, 0.173, 0.967, 0.904],
        weight: 1.25,
      },
      {
        name: 'Bain & Company',
        src: '/logos/bain.svg',
        width: 285,
        height: 36,
        ink: [0.009, 0.069, 0.991, 0.931],
        weight: 1.2,
      },
      { name: 'Google', src: '/logos/google.svg', width: 270, height: 82, ink: [0, 0, 1, 1], weight: 0.88 },
      {
        name: 'Colgate',
        src: '/logos/fold/colgate.png',
        width: 426,
        height: 276,
        ink: [0, 0.183, 1, 0.806],
      },
      {
        name: 'Airtel',
        src: '/logos/fold/airtel.png',
        width: 468,
        height: 276,
        ink: [0, 0.27, 1, 0.687],
        weight: 0.88,
      },
      { name: 'OpenAI', src: '/logos/openai.svg', width: 270, height: 73, ink: [0, 0, 1, 1], weight: 0.9 },
      { name: 'Meta', src: '/logos/meta.svg', width: 948, height: 191, ink: [0, 0, 1, 1], weight: 0.95 },
    ],
  },
  /** "Backed by Sequoia, Tiger Global, Lightrock" (V1's `backedBy`). No Tiger Global file in the repo,
   *  so its name is set in type beside the two marks. */
  backers: {
    label: 'Backed by',
    items: [
      // `ink`: where each mark's ink sits in its file (measured), so the backers take the leaders' sizing
      {
        name: 'Sequoia',
        logo: {
          src: '/logos/sequoia.svg',
          width: 303,
          height: 45,
          ink: [0.01, 0.067, 0.99, 0.933],
          weight: 0.95,
        },
      },
      { name: 'Tiger Global', logo: null },
      {
        name: 'Lightrock',
        logo: {
          src: '/logos/lightrock.svg',
          width: 199,
          height: 44,
          ink: [0.01, 0.045, 0.99, 0.955],
          weight: 1.2,
        },
      },
    ],
  },
  /**
   * PLACEHOLDER: the PDF asks for a live film of hands-on education, selling and campus life; this is the
   * team's existing film (1920 × 1080, silent loop). The poster is its first frame.
   */
  video: {
    src: '/media/hero-film.mp4',
    width: 1920,
    height: 1080,
    poster: img('/media/hero-film-poster.jpg', '', 1920, 1080),
  },
} as const;
