import { img, V3_ID, type V3Image } from './types';

/**
 * Proven outcomes (PDF Section 3, Part 1: the eyebrow, the headline, the fourteen stories and the bottom
 * line), in the PDF's words (its Title Case set in sentence case; no full stops on card text). The
 * section line's "Scaler's legacy of 11+ years in education" is left out on purpose (the user's call).
 * Per story: `venture` · `school` (the PDF's kicker, the card's eyebrow), `title` (the PDF's overlay),
 * `text` (the PDF's description). Stories whose photo on V1 was an Unsplash stand-in have `image: null`
 * and show the venture on a forest tile; Antimattr's is its own banner.
 *
 * `logo`: the venture's mark, shown in place of its written name where a transparent file exists in
 * `public/` (only NeoSapiens). Checked and skipped: Avendus (`logos/marks/avendus.png`, a 32px favicon
 * that turns into a box), NeoSapiens' `startups/neosapiens.svg` (a banner), Samsung (the grant's giver,
 * not the venture: on Percevia's card it would read as Percevia's own mark). No files for Pocket, Apple,
 * Fam, Y Combinator or the student brands (Dream Kit, Gredo, Chaubaraa, Onlyfeet, Trackaroo, Percevia).
 */
type Logo = { readonly name: string; readonly src: string; readonly width: number; readonly height: number };
export type V3OutcomeStory = {
  readonly venture: string;
  readonly school: string;
  readonly title: string;
  readonly text: string;
  readonly image: V3Image | null;
  readonly logo?: Logo;
};
export const v3Outcomes = {
  id: V3_ID.outcomes,
  eyebrow: 'Our proven outcomes',
  title: 'Scaler students didn’t settle for theory',
  lead: 'Here’s what they did instead before 20',
  rowLabel: 'What Scaler students did instead',
  bottomLine: 'Your first business starts in Year 1.',
  stories: [
    {
      venture: 'Internship in San Francisco',
      school: 'SST',
      title: 'Founder’s office in Y Combinator backed startup in San Francisco',
      text: 'Naga Chaitanya got selected for an internship in Pocket, based out of US',
      image: img(
        '/media/san-francisco-golden-gate-1280.webp',
        'The Golden Gate Bridge, San Francisco',
        1280,
        960,
      ),
    },
    {
      venture: 'NeoSapiens',
      school: 'Scaler Innovation Lab',
      logo: { name: 'NeoSapiens', src: '/internship/logos/neosapien.png', width: 462, height: 90 },
      title: 'AI startup funded on Shark Tank India',
      text: 'A Scaler Innovation Lab startup won funding on Shark Tank India for its AI-native wearable pendant',
      image: img(
        '/ug/sst/neosapiens.webp',
        'NeoSapiens, a Scaler Innovation Lab startup, on Shark Tank India',
        561,
        316,
        '65% 30%',
      ),
    },
    {
      venture: 'Dream Kit',
      school: 'SSB',
      title: '₹2 Cr toy brand · 12,000+ paying customers',
      text: 'Aashish US built a STEAM toy brand used across schools while working full-time at The Whole Truth',
      image: img(
        '/deck/built/dream-kit.webp',
        'Dream Kit’s founders showing Anupam Mittal their Boombox Speaker kit at SSB',
        800,
        1000,
        '50% 15%',
      ),
    },
    {
      venture: 'Percevia',
      school: 'SST',
      title: '₹25 lakh Samsung grant, in 2nd year',
      text: 'Chosen from 20,000+ entries, Tushar is building AI glasses for the visually impaired',
      image: img('/ug/sst/percevia.webp', 'Tushar with Percevia’s AI glasses', 1920, 1080, '92% 30%'),
    },
    {
      venture: 'First student at Apple',
      school: 'SST',
      title: 'First student at Apple, in 2nd year',
      text: 'Krishna cracked Apple’s prestigious Apple Academy while still at SST',
      image: img('/ug/sst/krishna.webp', 'Krishna at Apple', 715, 403, '90% 30%'),
    },
    {
      venture: '₹2L/month internship in Singapore',
      school: 'SST',
      title: '₹2L/month · global internship in Singapore',
      text: 'Sourashish Sarkar landed a global internship in Singapore paying ₹2 lakh a month, in his 2nd year at SST',
      image: img('/ug/sst/sourashish.webp', 'Sourashish Sarkar', 339, 369, '50% 35%'),
    },
    {
      venture: 'Gredo',
      school: 'SSB',
      title: '₹1 Cr+ ARR · vending machines across Bengaluru',
      text: 'Sanskriti Deshmukh built a protein-food brand live on Swiggy and Zomato',
      image: img(
        '/deck/built/gredo.webp',
        'Gredo’s founders beside their protein vending machine',
        800,
        1000,
        '50% 30%',
      ),
    },
    {
      venture: 'Antimattr',
      school: 'Scaler Innovation Lab',
      title: 'Selected for Y Combinator · backed by Nikhil Kamath’s WTFund',
      text: 'Built at Scaler Innovation Lab, Antimattr is building voice-first AI hardware',
      image: img('/startups/antimattr.webp', 'Antimattr', 1133, 542),
    },
    {
      venture: 'Trackaroo',
      school: 'SST',
      title: '₹25 lakh revenue · clients like Tata & Ather',
      text: 'Pratyush built a dealership management platform trusted by leading auto brands',
      image: img('/ug/sst/trackaroo.webp', 'Pratyush, Trackaroo', 1012, 604, '42% 30%'),
    },
    {
      venture: 'Product intern at Fam',
      school: 'SST',
      title: 'PM intern at YC-backed Fam · 2 crore+ users',
      // The PDF's card has "[Name]"; its Pillar 5 list names her ("Fam (YC-backed) · Shruti … (SST)")
      text: 'Shruti from Uttar Pradesh builds products used by millions',
      image: null,
    },
    {
      venture: 'Investing at Avendus',
      school: 'SSB',
      title: 'Fresher → investment advisor, Avendus',
      text: 'Pranav Bagla stepped up to an investment advisory role after SSB',
      image: null,
    },
    {
      venture: 'Chaubaraa',
      school: 'SSB',
      title: '₹30L+ ARR',
      text: 'Three SSB students built a perfume brand inspired by familiar memories and emotions',
      image: img(
        '/deck/built/chaubaraa.webp',
        'Chaubaraa’s founders behind their perfume stall at SSB',
        800,
        1000,
        '50% 25%',
      ),
    },
    {
      venture: 'Voice AI at 20',
      school: 'SST',
      title: 'Backed by a former JioHotstar director',
      // PLACEHOLDER: the PDF has "[Name]"
      text: '[Name] from Telangana is building a voice AI social concierge, two years after writing her first line of code',
      image: null,
    },
    {
      venture: 'Onlyfeet',
      school: 'SSB',
      title: '₹28L+ ARR',
      text: 'Mahnoor Z Mistry built a premium socks brand packaged in collectible cans for Gen Z',
      image: img(
        '/deck/built/onlyfeet.webp',
        'Onlyfeet’s novelty socks at SSB’s D2C Bazaar',
        720,
        900,
        '50% 45%',
      ),
    },
  ] satisfies readonly V3OutcomeStory[] as readonly V3OutcomeStory[],
} as const;
