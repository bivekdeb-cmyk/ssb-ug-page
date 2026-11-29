import { V3_HREF, V3_ID } from './types';

/**
 * Admissions (forest). The copy deck's Section 10 (left column: eligibility; right column: the five
 * steps; "For more info about fees & scholarships (Link to Admission & Fees page)").
 *
 * The CTA row carries `id={ctasId}` ("waitlist"): every "Join the early waitlist" on the page lands here.
 */
export const v3Admissions = {
  id: V3_ID.admissions,
  ctasId: 'waitlist',
  eyebrow: 'Admissions',
  // PDF Section 10's title
  title: 'Eligibility, admission process, fee & scholarships',
  eligibility: {
    label: 'Eligibility',
    items: [
      {
        title: 'Education',
        text: 'Currently in Class XII or passed Class XII in 2026, with a minimum of 60% from a recognised board (CBSE, ISC, state boards, IB, IGCSE or equivalent). Open to all streams',
      },
      {
        title: 'Profile-based evaluation',
        text: 'We evaluate your academics, SSAT score, extracurricular achievements and leadership, along with your motivation to build',
      },
    ],
  },
  process: {
    label: 'Admission process',
    steps: [
      {
        title: 'Information session',
        text: 'Attend a mandatory 30-minute live session covering the programme, fees and scholarships',
      },
      {
        title: 'Scholarship & Aptitude Test',
        text: 'Take the 70-minute online SSAT, which assesses admission and scholarship eligibility',
      },
      {
        title: 'Application online',
        text: 'Submit your application with academic records, achievements and a video essay and pay the application fee',
      },
      {
        title: 'Interview rounds',
        text: 'Shortlisted candidates appear for an online interview, followed by a case interview with senior leadership',
      },
      {
        title: 'Offer & acceptance',
        text: 'Receive your decision, then confirm your seat within 10 days of the offer',
      },
    ],
  },
  apply: { label: 'Join the early waitlist', href: V3_HREF.waitlist },
  brochure: { label: 'Download brochure', href: V3_HREF.brochure },
  // PLACEHOLDER href: the Admission & Fees page
  feesLink: { label: 'Fees & scholarships', href: V3_HREF.admissionFees },
} as const;
