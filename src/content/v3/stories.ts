import { V3_ID } from './types';

/**
 * Student voices. The copy deck's Section 9 ("Hear from our students from the Scaler Ecosystem: borrow
 * available videos from SSB and SST, non tech"); the reels are V1's (`REELS` in
 * sections/internship/InternshipSection.tsx, the live SSB page's success stories).
 *
 * PLACEHOLDER: these are SSB's own student testimonials, until the SST (non-tech) ones are picked.
 * Each `clip` is the student's own 9:16 MP4 on Scaler's CloudFront (linked, not copied). The card shows
 * the clip's first frame (the live page's covers carry a headline baked into the image, so they aren't used).
 */
export const v3Stories = {
  id: V3_ID.stories,
  eyebrow: 'Student stories',
  title: 'Hear from our students from the Scaler ecosystem',
  rowLabel: 'Student stories',
  reels: [
    {
      name: 'Akarsh',
      line: 'Created a GTM strategy for BSLR Technologies',
      clip: 'https://d2beiqkhq929f0.cloudfront.net/public_assets/assets/000/138/535/original/akarsh.mp4',
    },
    {
      name: 'Yukthi',
      line: 'Career pivot from operations to strategy',
      clip: 'https://d2beiqkhq929f0.cloudfront.net/public_assets/assets/000/138/859/original/yukhti_compressed.mp4',
    },
    {
      name: 'Moh',
      line: 'Building a Shark Tank funded startup',
      clip: 'https://d2beiqkhq929f0.cloudfront.net/public_assets/assets/000/138/217/original/Script_6_Moh_2_9-16_%281%29.mp4',
    },
    {
      name: 'Ayush',
      line: 'From CA to private equity',
      clip: 'https://d2beiqkhq929f0.cloudfront.net/public_assets/assets/000/138/536/original/ayush.mp4',
    },
    {
      name: 'Yash',
      line: 'From fintech intern to Founder’s Office',
      clip: 'https://d2beiqkhq929f0.cloudfront.net/public_assets/assets/000/138/537/original/yash.mp4',
    },
  ],
} as const;
