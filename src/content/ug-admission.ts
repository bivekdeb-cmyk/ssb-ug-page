import type { BottomNavItem } from '@/content/bottom-nav';
import type { Faq } from '@/content/admissions';
import {
  admissionCallback,
  admissionFaqs,
  admissionScholarships,
  admissionTop,
  type AdmissionFact,
  type AdmissionFeesContent,
  type AdmissionStepContent,
} from '@/content/admission';
import type { AdmissionsContent } from '@/sections/admissions/AdmissionsV4';
import type { CloseContent } from '@/sections/deck/DeckFinale';

/*
 * The UG admission page (/ug-admission, 2026-12-07): the Storyblok page
 * (ssx.storyblok.sclr.ac/school-of-business/ug-admission/, read that day) rebuilt on /admission's
 * sections. The team made it in Storyblok by duplicating the PGP admission page's components and
 * editing them, so the copy here is Storyblok's, word for word, and spreads /admission's content
 * (content/admission.ts) wherever Storyblok kept it. Pictures Storyblok has and the repo doesn't are
 * Storyblok's own image URLs. Every section is dark, as on Storyblok; the first fold on the forest green.
 *
 * Dates and fees as Storyblok has them: early bird closes 31 Dec 2026, then Intakes 1 to 5 (the PGP
 * dates), ₹45,00,000 for every intake, ₹50,000 admission fee. Not confirmed with the team; /admission's
 * PGP figures are untouched.
 *
 * The stakeholders' changes (2026-12-07, their PDF, items 1-10): ₹1,000 application fee, two intake
 * rounds, the fee structure, scholarships up to 80%. For Storyblok: handover/ug-admission-changes.md.
 */

const APPLY = 'https://www.scaler.com/school-of-business/application';
const BROCHURE =
  'https://d2beiqkhq929f0.cloudfront.net/public_assets/assets/000/164/923/original/brochure-nov-compressed.pdf?1763005202';

/** Storyblok's image service, at the width the page asks for. */
const sb = (path: string, w: number) =>
  `https://ssx.storyblok.sclr.ac/ssx-assets/storyblok/f/295113574620426/${path}/m/${w}x0/filters:quality(75)/`;

/** The strip over the navbar: the early bird's last date, counting down. */
export const ugAdmissionDeadline = {
  message: 'Early bird applications close',
  shortMessage: 'Early bird closes',
  to: '2026-12-31T23:59:00+05:30',
  label: '31 Dec 2026, 11:59 PM IST',
};

/** The first fold: /admission's, with Storyblok's line and its two facts. */
export const ugAdmissionTop: typeof admissionTop = {
  ...admissionTop,
  sub: 'Your application journey, fee and key dates',
  primaryCta: { label: 'Apply Now', href: APPLY },
  secondaryCta: { label: 'Download Brochure', href: BROCHURE },
  facts: [
    { value: '31 Dec 2026', label: 'Early bird closes', note: '11:59 PM IST', icon: 'calendar' },
    { value: 'Aug 2027', label: 'Batch begins', note: 'On Campus', icon: 'cap' },
  ] satisfies AdmissionFact[],
};

/** The steps' header. */
export const ugAdmissionStepsHead = {
  eyebrow: 'Admission process',
  title: 'Your Application Journey.|At a glance.',
};

/** The six steps, one timeline; steps 2 to 6 with Storyblok's pictures in the illustrations' place. */
export const ugAdmissionSteps: AdmissionStepContent[] = [
  {
    id: 'adm-eligibility',
    num: '01',
    label: 'Check your Eligibility',
    title: 'Check your Eligibility',
    lede: 'Applicants who meet the following academic requirements are eligible to apply for the programme.',
    groups: [
      {
        title: 'Education',
        points: [
          'Students currently in Class XII or who passed Class XII in 2026',
          'Minimum 60% in Class XII from a recognised board (CBSE, ISC, state boards, IB, IGCSE or equivalent)',
          'Open to all streams: science, commerce and humanities',
        ],
      },
    ],
  },
  {
    id: 'adm-session',
    num: '02',
    label: 'Attend Info Session',
    title: 'Register and Attend an Information Session',
    lede: 'Register on the website and book a 30-minute live information session with the admissions team.',
    groups: [
      {
        title: 'Session',
        points: ['Program: Curriculum, Faculty and Industry immersions', 'Fees and scholarships', 'Q&A.'],
      },
    ],
    note: 'Weekday and weekend slots are available for students and parents. Attendance is mandatory to proceed with the application.',
    cta: {
      label: 'Apply Now',
      href: APPLY,
      aside: { label: 'Early bird closes', date: '31 Dec 2026, 11:59 PM' },
    },
    image: { src: sb('1254x1254/db771cd524/information-session-checklist.webp', 640) },
  },
  {
    id: 'adm-ssat',
    num: '03',
    label: 'Take the SSAT',
    title: 'Take the SSB Scholarship & Aptitude Test (SSAT)',
    lede: '75-minute online proctored assessment for admission and scholarship eligibility.',
    groups: [
      {
        title: 'Test Details',
        points: [
          'Sections: Analytical Reasoning and Data Interpretation, Verbal Reasoning',
          'Deadline: 7 days after attending the information session.',
          'Mock Test: A practice test will be shared in advance.',
        ],
      },
    ],
    note: 'Fast track: Candidates with qualifying JEE, SAT, CUET or IPMAT scores may skip the SSAT and proceed directly to the application.',
    image: { src: sb('1254x1254/f81ff19f96/green-assessment-checklist-ui.webp', 640) },
  },
  {
    id: 'adm-application',
    num: '04',
    label: 'Submit Application',
    title: 'Submit Your Application Online',
    lede: 'Shortlisted candidates complete the application form',
    groups: [
      {
        title: 'Follow these steps:',
        points: [
          'Fill in your personal details, academic records (Class X, XI and XII marks with supporting documents) and any JEE, SAT, CUET or IPMAT scores.',
          'Add Extracurricular achievements',
          'Submit a video essay',
          'Pay the application fee to complete your application',
        ],
      },
    ],
    note: 'Candidates may also visit the campus during this stage.',
    image: { src: sb('1254x1254/8dc4ca8853/green-application-checklist-ui.webp', 640) },
  },
  {
    id: 'adm-interview',
    num: '05',
    label: 'Appear for interviews',
    title: 'Appear for interviews',
    groups: [
      {
        title: '2 Rounds:',
        points: [
          'First-round interview: Online Interview\nTests for: Structured thinking and communication',
          'Second-round interview: Offline case interview with SSB’s senior leadership\nTests for: Business problem solving abilities and reasoning skills',
        ],
      },
    ],
    image: { src: sb('1254x1254/002b5babfe/green-laptop-video-call-dashboard.webp', 640) },
  },
  {
    id: 'adm-decision',
    num: '06',
    label: 'Results',
    title: 'Receive Your Admission Decision',
    lede: 'Results are shared within 10 days of the interview. Candidates are either Accepted, Waitlisted or Not Selected.',
    groups: [
      {
        title: 'You\'ll either be:',
        points: [
          'Accepted: You receive your offer with your scholarship. Confirm your admission within 10 days by paying the admission fee of ₹50,000.',
          'Waitlisted: SSB does not maintain a ranked waitlist. Waitlisted candidates are reviewed at the end of every round.',
          'Not selected: You may reapply in the next academic year.',
        ],
      },
    ],
    note: 'Final Class XII marks are verified once board results are declared.',
    image: { src: sb('1254x1254/fa5f3ee049/admission-decision-accepted.webp', 640) },
  },
];

/** "Important dates": Storyblok's table, ₹45,00,000 for every intake, the brochure under the header. */
export const ugAdmissionFees: AdmissionFeesContent = {
  // (2026-12-07, the user's ask) the title is the section's name, no eyebrow over it; header above the tables
  title: 'Intake Rounds',
  layout: 'stacked',
  sub: 'Scholarships are limited. Applying early increases your chances of receiving one.\nThe early-applicant scholarship is available only in the Early bird round.',
  brochure: { cta: { label: 'Download Brochure', href: BROCHURE }, placement: 'header' },
  cardTitle: 'Intake Timelines',
  showFee: false,
  intakes: [
    { name: 'Early bird', by: '2026-12-31', byLabel: '31 Dec 2026', fee: '₹45,00,000' },
    { name: 'Intake 1*', by: '2027-02-14', byLabel: '14 Feb 2027', fee: '₹45,00,000' },
  ],
  footnote: '*Further intake rounds are yet to be announced and are subject to seat availability.',
  fine: 'Application fee ₹1,000 for every intake, non-refundable. Fees may be revised. Financing is available through our banking partners.',
  feeStructure: {
    title: 'Fee Structure',
    head: ['Year', 'Fee'],
    rows: [
      { label: 'Year 1 (includes ₹1L seat block fee)', value: '₹15L' },
      { label: 'Year 2', value: '₹14L' },
      { label: 'Year 3', value: '₹12.5L' },
      { label: 'Year 4', value: '₹3.5L' },
      { label: 'Total', value: '₹45L', total: true },
    ],
    notes: [
      { label: 'Application fee', text: '₹1,000, non-refundable.' },
      { label: 'Seat block fee', text: '₹1L, payable within 10 days of accepting the offer to confirm your seat.' },
      { label: 'Payment schedule', text: 'Tuition fees are payable term-wise.' },
      { label: 'Accommodation', text: 'Hostel is optional. Fees for apartment-style housing will be shared with your offer letter.' },
      { label: 'International immersion', text: 'A separate fee applies to the international immersion programme.' },
      { label: 'Parallel online degree', text: 'The fee is paid directly to the University as per its schedule.' },
    ],
  },
};

/** The scholarships: six, for school leavers, each opening its criteria. */
export const ugAdmissionScholarships: AdmissionsContent = {
  ...admissionScholarships,
  scholarshipsHead: {
    eyebrow: 'Fees & scholarships',
    title: 'Scholarships up to 80%.|Check your eligibility.',
  },
  scholarshipsTitle: 'Backing the best.',
  scholarshipsText:
    'Scholarships are awarded based on SSAT or accepted test scores, interviews and the overall profile. All applicants are considered automatically. Scholarships apply to tuition fees.',
  // PENDING (stakeholders, 2026-12-07): new copy for the six cards is to follow; the cards keep Storyblok's
  scholarshipNote: 'Decided after your interview. Apply early to be considered.',
  scholarships: [
    {
      k: 'For high achievers',
      t: 'Merit',
      full: 'Merit Scholarship',
      lede: 'Rewarding exceptional academic and SSAT performance.',
      c: [
        'Exceptional academic performance in Class X, XI, and XII',
        'Top performance in the SSB Scholarship & Aptitude Test (SSAT)',
        'Strong overall profile including academics and extracurriculars',
      ],
    },
    {
      k: 'For builders',
      t: 'Builder',
      full: 'Builder Scholarship',
      lede: 'Rewarding entrepreneurial spirit in building projects, businesses, or creative channels.',
      c: [
        'Started a business, side project, or creator channel',
        'Built a product, app, or service with real users',
        'Demonstrated initiative and execution beyond the classroom',
      ],
    },
    {
      k: 'For leaders',
      t: 'Leadership',
      full: 'Leadership Scholarship',
      lede: 'Recognising demonstrated leadership in school, clubs, or community.',
      c: [
        'Demonstrated leadership in school, clubs or community initiatives',
        'Held leadership positions in student government, clubs, or organizations',
        'Initiated or led impactful community projects',
      ],
    },
    {
      k: 'For athletes',
      t: 'Sports',
      full: 'Sports Scholarship',
      lede: 'Celebrating representation at state, national, or international level.',
      c: [
        'Representation at state, national or international level',
        'Competed in recognized sports competitions',
        'Demonstrated excellence and dedication in athletics',
      ],
    },
    {
      k: 'For women leaders',
      t: 'Women in Business',
      full: 'Women in Business Scholarship',
      lede: 'Empowering women who lead or build their own ventures.',
      c: [
        'Women who have demonstrated leadership in school, clubs, or community',
        'Women who have started their own venture or business',
        'Women showing exceptional initiative and achievement',
      ],
    },
    {
      k: 'For students in need',
      t: 'Merit-cum-Need',
      full: 'Merit-cum-Need Scholarship',
      lede: 'For strong candidates whose families require financial support.',
      c: ['Strong candidates whose families require financial support'],
    },
  ],
};

/** The FAQ: /admission's questions for school leavers (stakeholders' changes, 2026-12-07: the entrance
 *  score question for any exam, the ₹1,000 fee, results within 10 days, no "Who awards the scholarships?"). */
export const ugAdmissionFaqs: Faq[] = [
  {
    question: 'Who can apply?',
    answer:
      'Students currently in Class XII, or who passed Class XII in 2026. You need a minimum of 60% in Class XII from a recognised board (CBSE, ISC, state boards, IB, IGCSE or equivalent). All streams are welcome: science, commerce and humanities.',
  },
  {
    question: 'Do I need an entrance exam score to apply?',
    answer:
      'No entrance exam score is mandatory. Students without a standardised test score can take the SSAT to complete their application.',
  },
  { question: 'Is the application fee refundable?', answer: 'No. The ₹1,000 application fee is non-refundable.' },
  {
    question: 'When will I hear back after my interview?',
    answer:
      'Admission results are communicated within 10 days of completing your interviews. Successful candidates then have 7 days to decide whether to join.',
  },
  ...admissionFaqs.filter((f) => /loan|batch begin/i.test(f.question)),
];

/** The request-a-callback band: /admission's, with Storyblok's three facts. */
export const ugAdmissionCallback: CloseContent = {
  ...admissionCallback,
  // no facts (stakeholders, 2026-12-07): the band ends at its two actions
  facts: undefined,
};

/** The bottom navigation: Storyblok's five items. */
export const ugAdmissionNav: BottomNavItem[] = [
  { label: 'Overview', target: 'adm-top' },
  { label: 'Process', target: 'adm-steps' },
  { label: 'Dates', target: 'dates' },
  { label: 'Scholarships', target: 'scholarships' },
  { label: 'FAQ', target: 'faq-title' },
];
