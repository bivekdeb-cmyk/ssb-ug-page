import { img, V3_ID } from './types';

/**
 * 10 Campus life. Sources: V1 `CampusLifeSection` (content/community.ts `campusLife`: its gallery photos);
 * the copy deck's Section 7 ("Campus life and peer group: lively snapshots and videos from SST & SSB
 * cultural events; campus view"). Every photo is the team's own; fourteen landscape ones, the campus and
 * the events in turn. Captions from the photos' own alt text. The lead is the PDF's two lines ("Lively
 * snapshots and videos from SST & SSB cultural events", "Campus view") less "videos": the row has none
 * (the one campus film is Vision's).
 */
export const v3Campus = {
  id: V3_ID.campus,
  eyebrow: 'Campus life',
  title: 'Campus life and peer group',
  lead: 'Lively snapshots from SST & SSB cultural events, and the campus view',
  rowLabel: 'Campus life photos',
  photos: [
    {
      image: img('/campus/cohort.webp', 'An SSB cohort together on campus', 1600, 1067, '50% 62%'),
      caption: 'An SSB cohort on campus',
    },
    {
      image: img('/campus/building.webp', 'The SSB building in Bengaluru', 1600, 1067, '50% 55%'),
      caption: 'The SSB building, Bengaluru',
    },
    {
      image: img(
        '/campus/holi-colours.webp',
        'Two students smearing Holi colours on each other on campus',
        1080,
        900,
        '50% 45%',
      ),
      caption: 'Holi on campus',
    },
    {
      image: img(
        '/campus/navera-music.webp',
        'A singer performing on stage at the fest’s cultural night',
        1600,
        1067,
        '45% 45%',
      ),
      caption: 'Live music at Navera',
    },
    {
      image: img(
        '/campus/residence-courtyard.webp',
        'The garden courtyard between the residence blocks',
        1600,
        1067,
      ),
      caption: 'The residence courtyard',
    },
    {
      image: img(
        '/campus/prom.webp',
        'Students arriving on the red carpet for prom night',
        1600,
        1067,
        '50% 55%',
      ),
      caption: 'Prom night',
    },
    {
      image: img('/campus/class-session.webp', 'A full SSB classroom, a speaker at the front', 1600, 1067),
      caption: 'A class in session',
    },
    {
      image: img(
        '/campus/cricket-floodlights.webp',
        'A batter mid-swing in a cricket match under the floodlights',
        1600,
        1067,
        '55% 45%',
      ),
      caption: 'Cricket under the floodlights',
    },
    {
      image: img(
        '/campus/navera-standup.webp',
        'A stand-up comic performing at the fest’s cultural night',
        1600,
        1067,
        '62% 40%',
      ),
      caption: 'Stand-up at Navera',
    },
    {
      image: img('/campus/arch.webp', 'The Scaler School of Business arch on Commencement Day', 1600, 1067),
      caption: 'Commencement Day',
    },
    {
      image: img(
        '/campus/anupam-session.webp',
        'Anupam Mittal in a session with SSB students, a full room behind him',
        1600,
        1067,
      ),
      caption: 'Anupam Mittal on campus',
    },
    {
      image: img(
        '/campus/navera-shark-tank.webp',
        'A student pitching with a mic in the fest’s Shark Tank event',
        1600,
        1067,
        '48% 50%',
      ),
      caption: 'Shark Tank at Navera',
    },
    {
      image: img(
        '/campus/basketball.webp',
        'Students playing on the campus basketball court',
        1600,
        1067,
        '50% 60%',
      ),
      caption: 'The basketball court',
    },
    {
      image: img(
        '/campus/music-night.webp',
        'A singer and a guitarist performing at a music night',
        1600,
        1067,
      ),
      caption: 'A music night',
    },
  ],
} as const;
