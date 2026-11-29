import { img, V3_ID } from './types';

/**
 * Careers (forest). PDF Section 3, Part 2 (the bento: the wide tile and the figures) and Part 3 (the
 * recruiter network, "same as SSB PGP", V1's `placements.logos`). "Featured in The Times of India" is
 * the PDF's line, TO CONFIRM: the paper's wordmark was taken off V1 on 2026-11-16 as unverified. Every
 * tile carries the PDF's supporting line and tag.
 */
export const v3Careers = {
  id: V3_ID.careers,
  eyebrow: 'Careers',
  title: 'Stellar career prospects',
  lead: 'Internships from your first year. Offers before you graduate.',
  /** The PDF's wide tile */
  cohort: {
    title: 'SSB’s founding cohort tripled its pay',
    body: '3.2x average salary hike, featured in The Times of India',
    meta: 'SSB PGP',
    image: img('/media/cohort-group.webp', 'SSB’s founding cohort on campus', 1449, 1086),
  },
  /** The PDF's five small tiles and the tall one: big text, supporting line, tag (the tall tile's student
   * photo and video aren't in the repo, so it is a figure like the rest) */
  figures: [
    {
      value: '₹44 LPA',
      label: 'Offered via PPO to an undergraduate, before placement season even opened',
      meta: 'SST',
    },
    { value: '₹20.4L', label: 'Average CTC for SST’s first undergraduate batch', meta: 'SST' },
    { value: '100%', label: 'Internship placement across both SSB cohorts', meta: 'SSB PGP' },
    { value: '₹2L/month', label: 'Highest internship stipend, earned in 2nd year', meta: 'SST' },
    { value: '₹30.7L', label: 'Top 10% average CTC, SSB cohorts 1 & 2', meta: 'SSB PGP' },
    { value: '12+', label: 'Global internships · Bali, Singapore, New York and Germany', meta: 'SST' },
  ],
  recruiters: {
    /** PDF Part 3's heading: the title, and its tail as the lead */
    title: 'Our recruiter network',
    lead: 'Startups, MNCs & AI companies',
    /**
     * Transparent marks only (they're drawn off-white), in SSB PGP's order. Swiggy and PhonePe are the
     * knocked-out copies in `logos/mono/` (the originals' white glyph vanishes into a solid tile in the
     * monochrome treatment), Flipkart and Groww their wordmarks cropped from the originals (the tile and
     * the disc go blank). Still left out, no usable file: HealthifyMe, Landmark Group, The Times Group,
     * Aviva, ONDC, Zendesk. `width`/`height`: the file's viewBox or pixel size.
     */
    logos: [
      { name: 'Amazon', src: '/logos/amazon.svg', width: 614, height: 194 },
      { name: 'Goldman Sachs', src: '/logos/goldman-sachs.svg', width: 87, height: 37 },
      { name: 'EY', src: '/logos/ey.svg', width: 69, height: 69 },
      { name: 'Nomura', src: '/logos/nomura.svg', width: 294, height: 53 },
      { name: 'Samsung', src: '/logos/samsung.svg', width: 7108, height: 1136 },
      { name: 'Uber', src: '/logos/uber.svg', width: 927, height: 322 },
      { name: 'Razorpay', src: '/logos/razorpay.svg', width: 1933, height: 438 },
      { name: 'Swiggy', src: '/logos/mono/swiggy.svg', width: 160, height: 49 },
      { name: 'Zomato', src: '/logos/zomato.svg', width: 2550, height: 579 },
      { name: 'Flipkart', src: '/logos/mono/flipkart.svg', width: 12.5, height: 3.5 },
      { name: 'Blinkit', src: '/logos/blinkit.svg', width: 2953, height: 822 },
      { name: 'PhonePe', src: '/logos/mono/phonepe.svg', width: 221.873, height: 61.623 },
      { name: 'Myntra', src: '/logos/myntra.svg', width: 131, height: 41 },
      { name: 'Urban Company', src: '/logos/urban-company.svg', width: 2016, height: 579 },
      { name: 'Groww', src: '/logos/mono/groww.png', width: 455, height: 99 },
      { name: 'BharatPe', src: '/logos/bharatpe.png', width: 280, height: 48 },
      { name: 'Lenskart', src: '/logos/lenskart.svg', width: 161, height: 23 },
      { name: 'Zepto', src: '/logos/zepto.svg', width: 91, height: 30 },
      { name: 'ArcelorMittal', src: '/logos/arcelormittal.svg', width: 572, height: 238 },
      { name: 'Pine Labs', src: '/logos/pine-labs.svg', width: 1163, height: 302 },
      { name: 'BigBasket', src: '/logos/bigbasket.svg', width: 91, height: 34 },
      { name: 'OYO', src: '/logos/oyo.png', width: 1167, height: 404 },
      { name: 'Vedantu', src: '/logos/vedantu.png', width: 1074, height: 395 },
      { name: 'CK Birla Group', src: '/logos/ck-birla-group.svg', width: 2222, height: 315 },
      { name: 'FNP', src: '/logos/fnp.svg', width: 115, height: 37 },
    ],
  },
} as const;
