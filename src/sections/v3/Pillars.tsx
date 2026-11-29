import type { ReactNode } from 'react';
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
export function Pillars({
  nav = 'arrows',
  art = 'black',
  pointIcons,
  eyebrow,
  title,
  lead,
}: {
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
      id={c.id}
      eyebrow={eyebrow}
      title={title ?? c.title}
      lead={lead ?? c.lead}
      controls={nav === 'arrows' ? <V3CarouselControls for="pillars-row" /> : undefined}
      className="v3-pil"
    >
      <V3Carousel id="pillars-row" label={c.rowLabel} variant="wide" perView={2.3} perViewPhone={1.1}>
        {c.pillars.map((p, i) => (
          <V3Card
            key={p.title}
            className="v3-pil-card"
            image={
              art === 'cut' ? { ...p.image, src: p.image.src.replace('/pillars/', '/pillars/cut/') } : p.image
            }
            ratio="16/9"
            eyebrow={String(i + 1).padStart(2, '0')}
            title={p.title}
            body={p.line}
            sizes="(min-width: 1056px) 44vw, (min-width: 672px) 55vw, 90vw"
            meta={
              <span role="list" className="v3-pil-points">
                {p.points.map((pt, j) => (
                  <span key={pt} role="listitem" className="v3-pil-point">
                    {pointIcons?.[i]?.[j] ? (
                      <span className="v3-pil-point-icon" aria-hidden="true">
                        {pointIcons[i][j]}
                      </span>
                    ) : null}
                    {pt}
                  </span>
                ))}
              </span>
            }
          />
        ))}
      </V3Carousel>
      {nav === 'dots' ? (
        <PillarsDots rowId="pillars-row" count={c.pillars.length} itemName="pillars" />
      ) : null}
    </V3Section>
  );
}
