/**
 * /reviewed's people (2026-12-02, the team's review of /v6, built as /reviewed): the founders band's order and the Innovation Lab's
 * startups. Everything spreads /v4's or the deck's, so /v4 and /v5 keep theirs.
 */
import { deckLab } from './deck';
import { v4_founderAvatars, v4_founderFeature } from './v4';

/** The founders band, unchanged from /v4 but for the order: Ashneer Grover keeps his Short for Scaler (the
 *  feature's copy and still), and each other card keeps its own clip or photo. */
export const v7_founderFeature = { ...v4_founderFeature };
export const v7_founderAvatars = { ...v4_founderAvatars };

/** The review's order (the review: "Start with Anupam Mittal, then Ankur Warikoo, Ashneer, the GoZero
 *  founder, Udayesh Pandey, and many more"). The GoZero founder is Kiran Shah (the card's "Founder, Go Zero").
 *  Udayesh Pandey isn't in the repo (no photo, no line), so he isn't on the row yet; Shantanu Deshpande, not
 *  in the notes, closes it. */
export const v7_founderOrder = [
  'Anupam Mittal',
  'Ankur Warikoo',
  'Ashneer Grover',
  'Kiran Shah',
  'Shantanu Deshpande',
] as const;

/** The Innovation Lab's startups, the main page's six with NeoSapiens left out as before. The founders' photos
 *  and pedigree logos the review asked for wait on the team's files. */
export const v7_labVentures = deckLab.ugVentures.filter((v) => v.company !== 'NeoSapiens');
