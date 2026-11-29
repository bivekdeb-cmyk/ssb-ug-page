import { V3_ID } from './types';

/**
 * At a glance (PDF Section 1: the boxes, then the proof bar "directly under the hero"). Under the hero:
 * the three facts, then the proof figures; no title on screen. The logos and "Backed by" moved into the
 * hero's band (round 3).
 *
 * `proof`: the PDF's proof bar, value · label, in its order (sentence case; "44 LPA" takes the ₹ the PDF
 * gives the same offer in Section 3). Its second figure, "₹X Cr+ · Revenue from student startups", is the
 * PDF's own placeholder and is not rendered until the figure comes.
 */
export const v3Glance = {
  id: V3_ID.glance,
  /** For screen readers only */
  title: 'The programme at a glance',
  facts: [
    { value: '4 years', label: 'Including internships & study abroad' },
    { value: 'Bangalore', label: 'A new-age campus in India’s Silicon Valley' },
    { value: 'Only 100 seats', label: 'Highly talented peers' },
  ],
  proof: [
    { value: '₹44 LPA', label: 'Highest CTC at Scaler' },
    // PLACEHOLDER: figure to come
    // { value: '₹X Cr+', label: 'Revenue from student startups' },
    { value: '12+', label: 'Global internships across US, Singapore, etc' },
    { value: '1,200+', label: 'Scaler hiring partners' },
  ],
} as const;
