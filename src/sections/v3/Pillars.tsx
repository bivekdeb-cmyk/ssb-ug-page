import type { CSSProperties, ReactNode } from 'react';
import { v3Pillars as c } from '@/content/v3/pillars';
import { V3Card, V3Carousel, V3CarouselControls, V3Section } from './system';
import { PillarsDots } from './pillars/PillarsDots';
import './pillars.css';

/**
 * Pillars of the programme (PDF Section 4): the header (the section's name, its subhead), then the six
 * pillars as framed cards on one row, about 2.3 to a screen. Each card: the pillar's illustration (16:9,
 * engraved art on black, flush to the card's edges), its number, title, line, and its three bullets as a
 * short list under hairlines, all visible. The card's surface is the illustrations' black, so the art
 * runs into it. The rows line up across the cards (the carousel's subgrid). The list sits in the card's
 * Meta row (a `<p>`), so it is spans with list roles.
 *
 * `nav`: `arrows` (/v3) puts the system's two arrows in the header; `dots` (/v4) puts V1's control under
 * the row instead (a pill of dots between two arrows, PillarsDots). `art`: `black` (/v3), the illustrations
 * on their own black; `cut` (/v4), the same art cut out of its black (public/pillars/cut/, transparent) for
 * the page to set on its own colour. `pointIcons` sets an icon before each bullet.
 */
export type PillarDetail = {
  /** the card's subtext, in place of the pillar's own line */
  line?: string;
  /** a paragraph in place of the bullets (left out, the bullets stay) */
  text?: string;
  /** white marks, each at its own height (px) so they read as one size */
  logos?: readonly { src: string; alt: string; h: number }[];
  pills?: readonly string[];
  /** The row's width at 13px, logos and chips sized in em (the forest page): the row then shrinks with its
   *  card to stay on one line, never past its full size. Left out, the row keeps its px sizes. */
  fit?: number;
};

/** Another page's pillars (the forest page, 2026-12-07: Storyblok's six cards in /v4's design). Their photos
 *  are remote URLs, so they render as plain <img> in the card's media slot, not through next/image; a pillar
 *  with no points shows no bullets. */
export type PillarItem = {
  title: string;
  line: string;
  image: { src: string; alt: string; position?: string };
  points?: readonly string[];
};

function PillarRow({ d }: { d: PillarDetail }) {
  const fit = d.fit ? ({ '--pil-fit': d.fit } as CSSProperties) : undefined;
  if (d.logos?.length) {
    return (
      <span
        className="v3-pil-foot v3-pil-foot--logos"
        role="list"
        data-fit={d.fit ? '' : undefined}
        style={fit}
      >
        {d.logos.map((l) => (
          <span key={l.src} role="listitem" className="v3-pil-logo">
            {/* eslint-disable-next-line @next/next/no-img-element -- small static marks */}
            <img
              src={l.src}
              alt={l.alt}
              style={{ height: d.fit ? `${l.h / 13}em` : l.h }}
              loading="lazy"
              decoding="async"
            />
          </span>
        ))}
      </span>
    );
  }
  return (
    <span
      className="v3-pil-foot v3-pil-foot--pills"
      role="list"
      data-fit={d.fit ? '' : undefined}
      style={fit}
    >
      {d.pills?.map((p) => (
        <span key={p} role="listitem" className="v3-pil-pill">
          {p}
        </span>
      ))}
    </span>
  );
}

/** The bullet with each of `phrases` it contains wrapped in a <strong>. */
function mark(text: string, phrases?: readonly string[]): ReactNode {
  const hits = phrases?.filter((ph) => text.includes(ph));
  if (!hits?.length) return text;
  const esc = hits.map((h) => h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  return text.split(new RegExp(`(${esc.join('|')})`)).map((part, k) =>
    hits.includes(part) ? (
      <strong key={k} className="v3-pil-hl">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

export function Pillars({
  nav = 'arrows',
  art = 'black',
  pointIcons,
  eyebrow,
  title,
  lead,
  highlight,
  details,
  items,
  id,
  numbers = true,
}: {
  /** The 01–06 over each card's title; false drops them (the forest page). */
  numbers?: boolean;
  /** Another page's cards, in place of /v3's six; left out, /v3's own. */
  items?: readonly PillarItem[];
  /** Another section id (default /v3's `pillars`). */
  id?: string;
  /** Per pillar, in order (/v4, 2026-11-30): another subtext, and a row of logos or pills under the bullets
   *  that carries the pillar's names and figures (a `text` would replace the bullets with a paragraph). A
   *  pillar left out keeps its own. */
  details?: readonly (PillarDetail | undefined)[];
  /** Phrases to pick out in the bullets (/v4, 2026-11-30: the key facts, so the eye lands on them); /v3 has
   *  none. Each is matched as written. */
  highlight?: readonly string[];
  /** Another page's title and lead (/v4, 2026-11-29: shorter header copy); /v3 keeps its own. */
  title?: string;
  lead?: string;
  nav?: 'arrows' | 'dots';
  art?: 'black' | 'cut';
  /** An icon before each bullet, by pillar then bullet (/v4); decorative. */
  pointIcons?: readonly (readonly ReactNode[])[];
  /** An eyebrow over the title (/v4, where every section header has one); /v3 has none. */
  eyebrow?: string;
} = {}) {
  return (
    <V3Section
      id={id ?? c.id}
      eyebrow={eyebrow}
      title={title ?? c.title}
      lead={lead ?? c.lead}
      controls={nav === 'arrows' ? <V3CarouselControls for="pillars-row" /> : undefined}
      className="v3-pil"
    >
      <V3Carousel id="pillars-row" label={c.rowLabel} variant="wide" perView={2.3} perViewPhone={1.1}>
        {(items ?? c.pillars).map((p, i) => (
          <V3Card
            key={p.title}
            className="v3-pil-card"
            image={
              items
                ? undefined
                : art === 'cut'
                  ? { ...p.image, src: p.image.src.replace('/pillars/', '/pillars/cut/') }
                  : p.image
            }
            media={
              items ? (
                // eslint-disable-next-line @next/next/no-img-element -- remote CMS photo
                <img
                  src={p.image.src}
                  alt={p.image.alt}
                  loading="lazy"
                  decoding="async"
                  style={
                    'position' in p.image && p.image.position
                      ? { objectPosition: p.image.position }
                      : undefined
                  }
                />
              ) : undefined
            }
            ratio="16/9"
            eyebrow={numbers ? String(i + 1).padStart(2, '0') : undefined}
            title={p.title}
            body={details?.[i]?.line ?? p.line}
            sizes="(min-width: 1056px) 44vw, (min-width: 672px) 55vw, 90vw"
            meta={
              <>
                {details?.[i]?.text ? (
                  <span className="v3-pil-text">{details[i]!.text}</span>
                ) : p.points?.length ? (
                  <span role="list" className="v3-pil-points">
                    {p.points.map((pt, j) => (
                      <span key={pt} role="listitem" className="v3-pil-point">
                        {pointIcons?.[i]?.[j] ? (
                          <span className="v3-pil-point-icon" aria-hidden="true">
                            {pointIcons[i][j]}
                          </span>
                        ) : null}
                        {highlight ? <span>{mark(pt, highlight)}</span> : pt}
                      </span>
                    ))}
                  </span>
                ) : null}
                {/* /v4: a row of logos or pills under the bullets (inline elements: the meta row is a <p>) */}
                {details?.[i]?.logos?.length || details?.[i]?.pills?.length ? (
                  <PillarRow d={details[i]!} />
                ) : null}
              </>
            }
          />
        ))}
      </V3Carousel>
      {nav === 'dots' ? (
        <PillarsDots rowId="pillars-row" count={(items ?? c.pillars).length} itemName="pillars" />
      ) : null}
    </V3Section>
  );
}
