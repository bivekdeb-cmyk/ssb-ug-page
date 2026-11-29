import { v3PeopleLogo as L } from './faculty';
import { img } from './types';

/**
 * Faculty & mentors' first row: the mentors and investors (Faculty.tsx renders them; there is no Mentors
 * section). Sources: V1's `investors` and `mentorsSection` (content/community.ts), investors first; the
 * copy deck's Section 5 ("Mentors & Investors", same photos as SSB PGP). Logos as V1's cards, the logo'd
 * company taken out of the role (faculty.ts has the map and the rule).
 */
export const v3Mentors = {
  rowLabel: 'Mentors & investors',
  people: [
    {
      name: 'Navin Parwal',
      role: 'Founder',
      logo: L.mokobara,
      image: img('/people/navin-parwal.webp', 'Navin Parwal', 640, 800, '50% 0%'),
    },
    {
      name: 'Sidhant Goyal',
      role: 'EIR, Ex-Sequoia',
      logo: L.toddle,
      image: img('/people/sidhant-goyal.webp', 'Sidhant Goyal', 640, 800, '50% 0%'),
    },
    {
      name: 'Roel Janssen',
      role: 'Partner, Global Founders Capital, Ex-McKinsey',
      logo: null,
      image: img('/people/roel-janssen.webp', 'Roel Janssen', 640, 800, '50% 0%'),
    },
    {
      name: 'Akash Sinha',
      role: 'Founder & CEO',
      logo: L.cashfree,
      image: img('/people/akash-sinha.webp', 'Akash Sinha', 640, 800, '50% 0%'),
    },
    {
      name: 'Vedant Trivedi',
      role: 'Investor, Ex-Sequoia',
      logo: L.peakxv,
      image: img('/people/vedant-trivedi.webp', 'Vedant Trivedi', 640, 800, '50% 0%'),
    },
    {
      name: 'Dhron Kanish',
      role: 'Associate Partner',
      logo: L.mckinsey,
      image: img('/people/dhron-kanish.webp', 'Dhron Kanish', 640, 800, '50% 0%'),
    },
    {
      name: 'Divya Venkataraghavan',
      role: 'Principal, Lightrock / Aspada',
      logo: L.lightrock,
      image: img('/people/divya-venkataraghavan.webp', 'Divya Venkataraghavan', 640, 800, '50% 0%'),
    },
    {
      name: 'Saurabh Jain',
      role: 'Co-Founder',
      logo: L.stableMoney,
      image: img('/people/saurabh-jain.webp', 'Saurabh Jain', 640, 800, '50% 0%'),
    },
    {
      name: 'Sucheta Mahapatra',
      role: 'Ex-MD, Branch / Airtel / WeWork',
      logo: null,
      image: img('/people/sucheta-mahapatra.webp', 'Sucheta Mahapatra', 640, 800, '50% 0%'),
    },
    {
      name: 'Deepinder Goyal',
      role: 'Co-founder',
      logo: L.zomato,
      image: img('/people/deepinder-goyal.webp', 'Deepinder Goyal', 640, 800, '50% 0%'),
    },
    {
      name: 'Binny Bansal',
      role: 'Co-founder, Flipkart',
      logo: null,
      image: img('/people/binny-bansal.webp', 'Binny Bansal', 640, 800, '50% 0%'),
    },
    {
      name: 'Vijay Shekhar Sharma',
      role: 'MD',
      logo: L.paytm,
      image: img('/people/vijay-shekhar-sharma.webp', 'Vijay Shekhar Sharma', 640, 800, '50% 0%'),
    },
    {
      name: 'Kunal Shah',
      role: 'Founder, CRED',
      logo: null,
      image: img('/people/kunal-shah.webp', 'Kunal Shah', 640, 800, '50% 0%'),
    },
    {
      name: 'Rajan Anandan',
      role: 'MD',
      logo: L.peakxv,
      image: img('/people/rajan-anandan.webp', 'Rajan Anandan', 640, 800, '50% 0%'),
    },
  ],
} as const;
