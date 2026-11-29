import { img, V3_ID } from './types';

/** A logo on a person card: the file's intrinsic size, `name` its alt text (V3Card's `logo`). */
export type V3PeopleLogo = {
  readonly name: string;
  readonly src: string;
  readonly width: number;
  readonly height: number;
};
const logo = (name: string, src: string, width: number, height: number): V3PeopleLogo => ({
  name,
  src,
  width,
  height,
});

/**
 * The people cards' company marks (founders, mentors, faculty): V1's (`content/company-logos.ts`,
 * `content/community.ts`), transparent wordmarks only, each checked on the dark ground. Skipped (illegible
 * or a filled box once monochrome): IIM Bangalore, Airtel, LoEstro, Glance, Global Founders Capital, CRED,
 * Flipkart (its wordmark is tiny beside its bag).
 */
export const v3PeopleLogo = {
  shaadi: logo('Shaadi.com', '/logos/shaadi.svg', 400, 144),
  bharatpe: logo('BharatPe', '/logos/bharatpe.png', 280, 48),
  webveda: logo('WebVeda', '/logos/webveda.svg', 159, 32),
  epigamia: logo('Epigamia', '/logos/epigamia.png', 300, 65),
  stableMoney: logo('Stable Money', '/logos/stable-money.svg', 135, 29),
  cashfree: logo('Cashfree', '/logos/cashfree.svg', 149, 27),
  bcg: logo('BCG', '/logos/bcg.svg', 74, 31),
  mckinsey: logo('McKinsey & Company', '/logos/mckinsey.svg', 367, 52),
  toddle: logo('Toddle', '/logos/toddle.svg', 97, 34),
  blinkit: logo('Blinkit', '/logos/blinkit.svg', 2953, 822),
  paypal: logo('PayPal', '/logos/paypal.svg', 1336, 466),
  razorpay: logo('Razorpay', '/logos/razorpay.svg', 1933, 438),
  zomato: logo('Zomato', '/logos/zomato.svg', 2550, 579),
  aspora: logo('Aspora', '/logos/aspora.png', 439, 93),
  deutscheBank: logo('Deutsche Bank', '/logos/deutschebank.svg', 253, 54),
  mars: logo('Mars', '/logos/mars.svg', 98, 29),
  amazon: logo('Amazon', '/logos/amazon.svg', 614, 194),
  kpmg: logo('KPMG', '/logos/kpmg.svg', 81, 32),
  mokobara: logo('Mokobara', '/logos/live/mokobara.svg', 255, 57),
  peakxv: logo('Peak XV Partners', '/logos/peakxv.svg', 481, 101),
  lightrock: logo('Lightrock', '/logos/lightrock.svg', 199, 44),
  paytm: logo('Paytm', '/logos/paytm.svg', 17, 5),
} as const;
const L = v3PeopleLogo;

/**
 * 8 Faculty & mentors (one section; the mentors' people are in mentors.ts). Sources: V1's faculty group
 * (content/people.ts, the faculty with a portrait, and the logo of each one's first company); the copy deck's
 * Section 5 ("Faculty & Mentors: Mentors & Investors, Faculty; use same photos as in SSB PGP") and pillar 01
 * ("250+ hours with the people who build, run and fund companies", "Professors from Stanford, Oxford, IIM &
 * ISB"). Logos instead of names: where a role is "<role>, <the logo's company>", the company is the logo;
 * a role naming other companies too ("Ex-CMO, Epigamia/Colgate") stays whole under its first company's logo.
 */
export const v3Faculty = {
  id: V3_ID.faculty,
  // PDF Section 5's own title; its two rows are the PDF's "Mentors & Investors" and "Faculty". The pillar
  // lines this header used to borrow now live in the Pillars section, verbatim.
  eyebrow: undefined,
  title: 'Faculty & Mentors',
  lead: undefined,
  rowLabel: 'Faculty',
  people: [
    {
      name: 'Siddharth Menon',
      role: 'Ex-CMO, Epigamia/Colgate',
      logo: L.epigamia,
      image: img('/faculty/siddharth-menon.webp', 'Siddharth Menon', 640, 800, '50% 0%'),
    },
    {
      name: 'Saurabh Jain',
      role: 'Co-Founder',
      logo: L.stableMoney,
      image: img('/faculty/saurabh-jain.webp', 'Saurabh Jain', 640, 800, '50% 0%'),
    },
    {
      name: 'Akash Sinha',
      role: 'CEO & Co-Founder',
      logo: L.cashfree,
      image: img('/faculty/akash-sinha.webp', 'Akash Sinha', 640, 800, '50% 0%'),
    },
    {
      name: 'Puneet',
      role: 'Partner',
      logo: L.bcg,
      image: img('/faculty/puneet.webp', 'Puneet', 640, 800, '50% 0%'),
    },
    {
      name: 'Dhron Kanish',
      role: 'Associate Partner',
      logo: L.mckinsey,
      image: img('/faculty/dhron-kanish.webp', 'Dhron Kanish', 640, 800, '50% 0%'),
    },
    {
      name: 'Sidhant Goyal',
      role: 'Ex-Sequoia Capital',
      logo: L.toddle,
      image: img('/faculty/sidhant-goyal.webp', 'Sidhant Goyal', 640, 800, '50% 0%'),
    },
    {
      name: 'Jacob Singh',
      role: 'Ex-CTO',
      logo: L.blinkit,
      image: img('/faculty/jacob-singh.webp', 'Jacob Singh', 640, 800, '50% 0%'),
    },
    {
      name: 'Malthi SS',
      role: 'Ex-Product Director',
      logo: L.paypal,
      image: img('/faculty/malthi-ss.webp', 'Malthi SS', 640, 800, '50% 0%'),
    },
    {
      name: 'Kanishk Mehta',
      role: 'Sr. Product Director',
      logo: L.razorpay,
      image: img('/faculty/kanishk-mehta.webp', 'Kanishk Mehta', 640, 800, '50% 0%'),
    },
    {
      name: 'Saurabh Sengupta',
      role: 'Ex-SVP Sales',
      logo: L.zomato,
      image: img('/faculty/saurabh-sengupta.webp', 'Saurabh Sengupta', 640, 800, '50% 0%'),
    },
    {
      name: 'Gaurav Dadhich',
      role: 'Founder, Ex-Flipkart/Razorpay/Amazon',
      logo: null,
      image: img('/faculty/gaurav-dadhich.webp', 'Gaurav Dadhich', 640, 800, '50% 0%'),
    },
    {
      name: 'Sudarshan Tapuriah',
      role: 'Head of Finance & IR, Ex-Bain',
      logo: L.aspora,
      image: img('/faculty/sudarshan-tapuriah.webp', 'Sudarshan Tapuriah', 640, 800, '50% 0%'),
    },
    {
      name: 'Amit Puniyani',
      role: 'Ex-VP, Deutsche Bank/J.P. Morgan',
      logo: L.deutscheBank,
      image: img('/faculty/amit-puniyani.webp', 'Amit Puniyani', 640, 800, '50% 0%'),
    },
    {
      name: 'Sandeep Das',
      role: 'Ex-Global Lead, Mars/PwC/Accenture',
      logo: L.mars,
      image: img('/faculty/sandeep-das.webp', 'Sandeep Das', 640, 800, '50% 0%'),
    },
    {
      name: 'Narahari Hansoge',
      role: 'IIM Faculty, PhD IIM-B',
      logo: null,
      image: img('/faculty/narahari-hansoge.webp', 'Narahari Hansoge', 640, 800, '50% 0%'),
    },
    {
      name: 'Vatsal Sanghvi',
      role: 'Founder, Ex-Flipkart',
      logo: null,
      image: img('/faculty/vatsal-sanghvi.webp', 'Vatsal Sanghvi', 640, 800, '50% 0%'),
    },
    {
      name: 'Abhishek Srivastava',
      role: 'CEO & Co-founder, The CareerTrek Company, Ex-Apple',
      logo: null,
      image: img('/faculty/abhishek-srivastava.webp', 'Abhishek Srivastava', 640, 800, '50% 0%'),
    },
    {
      name: 'Payal Jain',
      role: 'Partner, Investment Banking, LoEstro Advisors',
      logo: null,
      image: img('/faculty/payal-jain.webp', 'Payal Jain', 640, 800, '50% 0%'),
    },
    {
      name: 'Rakesh Retnakaran',
      role: 'Lead AI PM, Glance, Ex-Zynga',
      logo: null,
      image: img('/faculty/rakesh-retnakaran.webp', 'Rakesh Retnakaran', 640, 800, '50% 0%'),
    },
    {
      name: 'Pranay Jindal',
      role: 'Founder & CEO, Olive Arc, Ex-Airtel',
      logo: null,
      image: img('/faculty/pranay-jindal.webp', 'Pranay Jindal', 640, 800, '50% 0%'),
    },
    {
      name: 'Akash Krishnan',
      role: 'Director Analyst, Gartner, PhD IIM Calcutta',
      logo: null,
      image: img('/faculty/akash-krishnan.webp', 'Akash Krishnan', 640, 800, '50% 0%'),
    },
    {
      name: 'Rishabh Ladha',
      role: 'Head of GTM, EPIC, Sales Professor & Coach',
      logo: null,
      image: img('/faculty/rishabh-ladha.webp', 'Rishabh Ladha', 640, 800, '50% 0%'),
    },
    {
      name: 'Shruthi Reddy',
      role: 'Sr. Growth Marketing Manager, Chai Shots, Ex-Pocket FM',
      logo: null,
      image: img('/faculty/shruthi-reddy.webp', 'Shruthi Reddy', 640, 800, '50% 0%'),
    },
    {
      name: 'Suraaj Hasija',
      role: 'Manager, AI CoE, Mastercard',
      logo: null,
      image: img('/faculty/suraaj-hasija.webp', 'Suraaj Hasija', 640, 800, '50% 0%'),
    },
    {
      name: 'Pulkit Aneja',
      role: 'Data Scientist, Ex-Amazon/Meesho',
      logo: L.amazon,
      image: img('/faculty/pulkit-aneja.webp', 'Pulkit Aneja', 640, 800, '50% 0%'),
    },
    {
      name: 'Amardeep Singh',
      role: 'Business Modelling & Strategy, Ex-KPMG',
      logo: L.kpmg,
      image: img('/faculty/amardeep-singh.webp', 'Amardeep Singh', 640, 800, '50% 0%'),
    },
    {
      name: 'Rahul Mohandas',
      role: 'Product Leader, Adjunct Faculty, BITS Pilani',
      logo: null,
      image: img('/faculty/rahul-mohandas.webp', 'Rahul Mohandas', 640, 800, '50% 0%'),
    },
    {
      name: 'Dr. Bhupesh Manoharan',
      role: 'Dean & Associate Professor, Marketing',
      logo: null,
      image: img('/faculty/bhupesh-manoharan.webp', 'Dr. Bhupesh Manoharan', 640, 800, '50% 0%'),
    },
    {
      name: 'Dr. Ray Titus',
      role: 'Marketing Professor & Best-selling Author',
      logo: null,
      image: img('/faculty/ray-titus.webp', 'Dr. Ray Titus', 640, 800, '50% 0%'),
    },
    {
      name: 'Dr. Vipin Sreekumar',
      role: 'Associate Professor, Strategy & Entrepreneurship',
      logo: null,
      image: img('/faculty/vipin-sreekumar.webp', 'Dr. Vipin Sreekumar', 640, 800, '50% 0%'),
    },
    {
      name: 'Dr. Subhonil Ghoshal',
      role: 'Ex-VP, Procurement & Supply Chain Practice',
      logo: null,
      image: img('/faculty/subhonil-ghoshal.webp', 'Dr. Subhonil Ghoshal', 640, 800, '50% 0%'),
    },
    {
      name: 'Dr. Shyam Sadasivan',
      role: 'Leadership Coach, Educator & Author',
      logo: null,
      image: img('/faculty/shyam-sadasivan.webp', 'Dr. Shyam Sadasivan', 640, 800, '50% 0%'),
    },
    {
      name: 'Dr. Subhasis Mishra',
      role: 'Data Scientist',
      logo: null,
      image: img('/faculty/subhasis-mishra.webp', 'Dr. Subhasis Mishra', 640, 800, '50% 0%'),
    },
  ],
} as const;
