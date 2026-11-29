import { V3_HREF, V3_ID } from './types';

/**
 * The navigation: V3Nav's four centred links, the phone menu's list and the Apply pill. Links point at
 * /v3's own section ids (V3_ID).
 */
export const v3Nav = {
  homeHref: `#${V3_ID.hero}`,
  bar: [
    { label: 'Programme', href: `#${V3_ID.pillars}` },
    { label: 'Outcomes', href: `#${V3_ID.outcomes}` },
    { label: 'Curriculum', href: `#${V3_ID.curriculum}` },
    { label: 'Admissions', href: `#${V3_ID.admissions}` },
  ],
  menu: [
    { label: 'Programme', href: `#${V3_ID.pillars}` },
    { label: 'Outcomes', href: `#${V3_ID.outcomes}` },
    { label: 'Careers', href: `#${V3_ID.careers}` },
    { label: 'Curriculum', href: `#${V3_ID.curriculum}` },
    { label: 'Faculty', href: `#${V3_ID.faculty}` },
    { label: 'Campus life', href: `#${V3_ID.campus}` },
    { label: 'Admissions', href: `#${V3_ID.admissions}` },
    { label: 'FAQs', href: `#${V3_ID.faq}` },
  ],
  apply: { label: 'Apply', href: V3_HREF.waitlist },
} as const;
