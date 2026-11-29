import { V3_HREF, V3_ID } from './types';

/**
 * Footer. Sources: V1 `DeckFooter` (sections/site/data.ts `SSB_FOOTER`, and the campus address written in
 * the component); the hero's two CTAs (copy deck Section 1). Links point at /v3's own section ids.
 */
export const v3Footer = {
  name: 'Scaler School of Business',
  primaryCta: { label: 'Join the early waitlist', href: V3_HREF.waitlist },
  secondaryCta: { label: 'Download brochure', href: V3_HREF.brochure },
  columns: [
    {
      title: 'Explore',
      links: [
        { label: 'Programme', href: `#${V3_ID.pillars}` },
        { label: 'Outcomes', href: `#${V3_ID.outcomes}` },
        { label: 'Curriculum', href: `#${V3_ID.curriculum}` },
      ],
    },
    {
      title: 'Next steps',
      links: [
        { label: 'Faculty', href: `#${V3_ID.faculty}` },
        { label: 'Admissions', href: `#${V3_ID.admissions}` },
        { label: 'FAQs', href: `#${V3_ID.faq}` },
      ],
    },
  ],
  campus: {
    title: 'Campus',
    // TO CONFIRM (V1's note): from a college directory; Scaler's own pages name only Electronic City, Bengaluru
    address: [
      '14, 3rd Cross, Parappana Agrahara,',
      'Electronic City Phase 1, Bengaluru,',
      'Karnataka 560100',
    ],
  },
  legal: '© 2026 InterviewBit Technologies Pvt. Ltd.',
} as const;
