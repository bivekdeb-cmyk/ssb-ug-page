/**
 * Shared shapes for the /v3 copy layer. Every image is the same shape (src, alt, intrinsic size, crop
 * focus), so an item's `image` is either one of these or `null` (no photo in the repo yet). Only images
 * already in `public/` are referenced: V1's Unsplash stand-ins are not carried over (see COVERAGE.md).
 */
export type V3Image = {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  /** CSS object-position, to keep the subject in the crop */
  readonly position: string;
};

export type V3Link = { readonly label: string; readonly href: string };
export type V3Logo = { readonly name: string; readonly src: string };

export const img = (
  src: string,
  alt: string,
  width: number,
  height: number,
  position = '50% 50%',
): V3Image => ({
  src,
  alt,
  width,
  height,
  position,
});

/**
 * The page's actions. PLACEHOLDER hrefs, as V1's: the waitlist form, the brochure, the callback form and
 * the Admission & Fees page have no destinations yet. `#waitlist` is the admissions CTA row's id (V1).
 */
export const V3_HREF = {
  waitlist: '#waitlist',
  brochure: '#brochure',
  callback: '#callback',
  admissionFees: '#admission-fees',
} as const;

/**
 * Section ids on /v3: the one source of truth. Every section renders its id from here and the nav, the
 * menu, the footer and in-page links point at these.
 */
export const V3_ID = {
  hero: 'top',
  /** At a glance, under the hero: the three facts and the proof bar. */
  glance: 'glance',
  vision: 'vision',
  founders: 'founders',
  outcomes: 'outcomes',
  careers: 'careers',
  /** Pillars of the programme (PDF Section 4): the nav's "Programme" lands here. */
  pillars: 'pillars',
  faculty: 'faculty',
  mentors: 'mentors',
  lab: 'lab',
  curriculum: 'curriculum',
  campus: 'campus',
  superMentors: 'super-mentors',
  stories: 'stories',
  admissions: 'admissions',
  faq: 'faq',
  close: 'apply',
} as const;
