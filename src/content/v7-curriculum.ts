/**
 * /reviewed's curriculum block (2026-12-02, the team's review of /v6, built as /reviewed): the chapters' copy and media, each spreading
 * /v4's (content/v4.ts) or the deck's (content/deck.ts) and changing only what the review asked. /v4 and /v5
 * keep theirs. Content only: the sections render as they do on the main page.
 */
import { deckAiProducts } from './deck';
import { v4_aiBuilt, v4_business } from './v4';
import { v7_heads } from './v7';

/** PLACEHOLDER: the "photo to come" card, where the review asked for a new picture (the team's to send). */
const TO_COME = '/ug/photo-to-come.svg';

/**
 * 01 Build businesses: the cards in the review's order (D2C, Hustle Venture, Content, MicroSaaS). The D2C,
 * Content and MicroSaaS pictures are placeholders until the team's (the review: "change the D2C thumbnail from
 * 'MBA students…'", "better images / videos for content and SaaS"); the D2C card drops the "MBA students"
 * video with it. Hustle Venture keeps /v4's VC pitch video. Labels, points and ventures are /v4's.
 */
const BIZ_ORDER = ['D2C Brand', 'Hustle Venture', 'Content Channel', 'MicroSaaS Tool'];
const BIZ_TO_COME = new Set(['D2C Brand', 'Content Channel', 'MicroSaaS Tool']);
const bizCard = (label: string) => {
  const c = v4_business.cards.find((b) => b.label === label)!;
  return BIZ_TO_COME.has(label) ? { ...c, image: TO_COME, position: '50% 50%', video: undefined } : c;
};
export const v7c_business = {
  ...v4_business,
  ...v7_heads.business,
  cards: BIZ_ORDER.map(bizCard),
};

/** 03 AI: the four products' pictures are placeholders until the team's (the review: "all thumbnails look the
 *  same - modify them"). */
export const v7c_ai = {
  ...deckAiProducts,
  ...v7_heads.ai,
  products: deckAiProducts.products.map((p) => ({ ...p, image: TO_COME })),
};

/** "Built with AI at Scaler", as /v4's. */
export const v7c_aiBuilt = v4_aiBuilt;
