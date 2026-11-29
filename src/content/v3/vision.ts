import { img, V3_ID } from './types';

/** Vision (PDF Section 1: "Vision behind the programme [Launch video]"). */
export const v3Vision = {
  id: V3_ID.vision,
  eyebrow: 'Vision',
  title: 'The vision behind the programme',
  video: {
    // PLACEHOLDER: SSB's "Program Overview" on YouTube until the UG launch video is out
    youtubeId: 'XLEGsivJZHM',
    title: 'The vision behind the programme',
    // PLACEHOLDER poster: the campus film's, until the launch video arrives
    poster: img(
      '/media/campus-film-poster.jpg',
      'Students walking down the campus path between Scaler banners',
      1920,
      1080,
    ),
  },
} as const;
