import { img } from './types';

/**
 * Pillars of the programme (PDF Section 4), between Careers (Section 3) and the curriculum. Every word is
 * the PDF's: the section's name as the Title, its subhead as the Lead (punctuation tidied: the dash and
 * "startup/ MNC"), and all six pillars, each with its title, its line (the words after the PDF's colon or
 * dash) and its three bullets. No full stops on card text. The PDF's "(can remove 1 from below)" is left
 * to the team: all six are shown.
 *
 * Images: the team's six illustrations (engraved black-and-white with the brand green, on black), one per
 * pillar, 16:9, in `public/pillars/`.
 *
 * No logos: the only company names are inside a bullet ("Companies like Mokobara, Ajio, Practo &
 * Quenzy"), kept as the PDF's words.
 */
export const v3Pillars = {
  /** Not in V3_ID: its `pillars` key is deprecated and shares Glance's id. */
  id: 'pillars',
  title: 'Pillars of the programme',
  lead: 'Graduate with 3 career pathways — scale your startup, grow your family business, or get placed at a top startup/MNC',
  rowLabel: 'The six pillars of the programme',
  pillars: [
    {
      title: 'World-class faculty, mentors & peers',
      line: '250+ hours with the people who build, run and fund companies',
      points: [
        'Curriculum built by Founders, CXOs & Industry leaders',
        'Professors from Stanford, Oxford, IIM & ISB',
        'A selective cohort, plus talented SST & PGP peers',
      ],
      image: img(
        '/pillars/faculty.webp',
        'Illustration: a mentor and two students above a handshake, with a chart, a chess king and coins',
        1672,
        941,
        '50% 50%',
      ),
    },
    {
      title: 'Build 4 real businesses',
      line: 'A MicroSaaS tool, a D2C brand, a content channel and your own startup',
      points: [
        '₹5 Cr venture fund & VC Demo Days with 50+ investors',
        'Access to Scaler Innovation Lab & SST tech co-founders',
        'Content Creator Lab to support your creator-preneur journey',
      ],
      image: img(
        '/pillars/businesses.webp',
        'Illustration: a hand stacking building blocks marked with a laptop, a shopping bag, a video and a rocket',
        1672,
        941,
        '50% 50%',
      ),
    },
    {
      title: 'Internships from Year 1',
      line: 'Work inside real companies from your first summer',
      points: [
        'Founder’s office & EIR roles at top Indian startups',
        '12+ global internships across Singapore, Dubai, etc',
        '1,200+ hiring partners across MNCs & AI companies',
      ],
      image: img(
        '/pillars/internships.webp',
        'Illustration: an intern ID badge between a calendar and a laptop showing an office building',
        1672,
        941,
        '50% 50%',
      ),
    },
    {
      title: 'Ship 4+ no-code AI products',
      line: 'Build AI agents that real businesses use',
      points: [
        '500+ hours of applied AI & 4+ shipped products',
        '1:1 mentorship from experts from OpenAI, Meta, Google',
        '30+ tools & 3 hackathons with SST',
      ],
      image: img(
        '/pillars/ai-products.webp',
        'Illustration: a hand placing a block on a stack of AI agent blocks beside a laptop',
        1672,
        941,
        '50% 50%',
      ),
    },
    {
      title: 'Global & Pan-India Immersions',
      line: 'Study business on factory floors and in global hubs',
      points: [
        '2+ Global immersions at top schools across Singapore, Dubai, etc',
        '6+ Visits to India’s manufacturing hubs and headquarters',
        '4+ Winter Treks & cultural experiences across India',
      ],
      image: img(
        '/pillars/immersions.webp',
        'Illustration: a globe with pinned routes between a factory, a skyline and a map of India',
        1672,
        941,
        '50% 50%',
      ),
    },
    {
      title: 'Live projects, including your family business',
      line: 'Solve real problems for real businesses',
      points: [
        'Companies like Mokobara, Ajio, Practo & Quenzy',
        'An optional Family Business track from Year 3',
        'Harvard Business School cases',
      ],
      image: img(
        '/pillars/live-projects.webp',
        'Illustration: a hand fitting the last puzzle piece between a shop, a laptop chart, an office and a factory',
        1672,
        941,
        '50% 50%',
      ),
    },
  ],
} as const;
