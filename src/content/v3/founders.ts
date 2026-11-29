import { v3PeopleLogo as logo, type V3PeopleLogo } from './faculty';
import { img, V3_ID, type V3Image } from './types';

export type V3Founder = {
  readonly name: string;
  /** The credential, one line; a company shown as `logo` isn't written again. */
  readonly role: string;
  readonly logo: V3PeopleLogo | null;
  readonly photo: V3Image;
  /** A muted loop that plays while the card is in view (one at a time); `photo` is its poster. */
  readonly clip: string | null;
  readonly credit: { readonly label: string; readonly href: string } | null;
};

/**
 * Faculty founders (PDF Section 2: "Learn from 'world class faculty' - founders, investors, & top b-school
 * professors"; marquee founders Anupam, Shantanu, Kiran, Ashneer, Ankur; "same photos as SSB PGP", the
 * photos and clips V1's `DeckFounders` uses). Title and lead are V1's heading split at its full stop.
 * Each `role` is V1's credential with the logo'd company taken out. Mittal's ₹50 lakh is an *offer* to
 * invest, never "raised". No logo file in the repo for Bombay Shaving Company, Go Zero or Shark Tank India.
 */
export const v3Founders = {
  id: V3_ID.founders,
  // word joiners after the hyphens keep "world-class" and "B-school" whole on phones
  title: 'Learn from world-\u2060class faculty',
  lead: 'Founders, investors & top B-⁠school professors',
  rowLabel: 'Founders who teach at Scaler',
  people: [
    {
      name: 'Anupam Mittal',
      role: 'Founder & CEO · Shark Tank India judge',
      logo: logo.shaadi,
      photo: img(
        '/media/mittal-band.webp',
        'Anupam Mittal at the student pitches at SSB',
        1600,
        686,
        '6% 50%',
      ),
      clip: '/media/mittal-band.mp4',
      credit: null,
    },
    {
      name: 'Shantanu Deshpande',
      role: 'Founder & CEO, Bombay Shaving Company',
      logo: null,
      photo: img(
        '/media/shantanu-card.webp',
        'Shantanu Deshpande’s masterclass at SSB',
        1280,
        720,
        '52% 50%',
      ),
      clip: null,
      credit: null,
    },
    {
      name: 'Kiran Shah',
      role: 'Founder, Go Zero · Shark Tank India',
      logo: null,
      photo: img('/media/kiran-card.webp', 'Kiran Shah speaking on stage at SSB', 1280, 720, '14% 50%'),
      clip: null,
      credit: null,
    },
    {
      name: 'Ashneer Grover',
      role: 'Co-founder · Founder, Third Unicorn',
      logo: logo.bharatpe,
      // PLACEHOLDER: the only freely licensed photo of him (Wikimedia Commons, CC BY-SA 4.0); the credit must show
      photo: img(
        '/media/ashneer-card.jpg',
        'Ashneer Grover’s book Doglapan, held up at a book fair',
        1280,
        720,
        '8% 50%',
      ),
      clip: null,
      credit: {
        label: 'Photo: M Rahil 2004, CC BY-SA 4.0',
        href: 'https://commons.wikimedia.org/wiki/File:DOGLAPAN_FT~ASHNEER_GROVER~.jpg',
      },
    },
    {
      name: 'Ankur Warikoo',
      role: 'Founder · Author, Do Epic Shit',
      logo: logo.webveda,
      photo: img('/media/warikoo-band.webp', 'Ankur Warikoo at SSB’s convocation', 980, 720, '4% 50%'),
      clip: '/media/warikoo-band.mp4',
      credit: null,
    },
  ] satisfies readonly V3Founder[],
} as const;
