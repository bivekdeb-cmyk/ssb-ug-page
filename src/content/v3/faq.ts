import { V3_ID } from './types';

/**
 * FAQ. The copy deck's Section 11 (FAQs) is empty, so the questions are V1's (`faqsUg`, content/ug.ts),
 * answered only with what the deck says elsewhere (hero boxes, Section 10, the pillars).
 *
 * DRAFT: for the team to replace with the real FAQs.
 */
export const v3Faq = {
  id: V3_ID.faq,
  eyebrow: 'FAQs',
  title: 'Frequently asked questions',
  items: [
    {
      question: 'Who can apply to the UG programme?',
      answer:
        'Students currently in Class XII, or who passed Class XII in 2026, with a minimum of 60% from a recognised board (CBSE, ISC, state boards, IB, IGCSE or equivalent). Open to all streams',
    },
    {
      question: 'How long is the programme, and where is it held?',
      answer:
        'Four years, including internships and study abroad, on a new-age campus in Bangalore, India’s Silicon Valley',
    },
    {
      question: 'How many seats are there?',
      answer: 'Only 100: a selective cohort, plus talented SST & PGP peers',
    },
    {
      question: 'Do I need a coding background for the AI curriculum?',
      answer: 'No coding background is needed: you ship 4+ AI products across 500+ hours of applied AI',
    },
    {
      question: 'What does the admission process involve?',
      answer:
        'Five steps: an information session, the Scholarship & Aptitude Test (SSAT), an online application, interview rounds, then the offer and acceptance',
    },
    {
      question: 'When do internships start?',
      answer: 'From Year 1: you work inside real companies from your first summer',
    },
  ],
} as const;
