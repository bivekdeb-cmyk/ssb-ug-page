import { v3Founders as c } from '@/content/v3/founders';
import { FounderClip } from './founders/FounderClip';
import { V3Card, V3Carousel, V3CarouselControls, V3Section } from './system';
import './founders.css';

/**
 * next/image sizes for a landscape still cropped to a 4:5 card: the image is drawn at the card's height,
 * so its width is the card's width × 1.25 × the photo's ratio (cards ~29vw desktop, 43vw tablet, 80vw phone).
 */
const sizesFor = (w: number, h: number) => {
  const k = 1.25 * Math.max(1, w / h);
  const vw = (n: number) => `${Math.round(n * k)}vw`;
  return `(min-width: 1056px) ${vw(29)}, (min-width: 672px) ${vw(43)}, ${vw(80)}`;
};

/**
 * Faculty founders: V1's heading (title, lead; no eyebrow, it would repeat the title), then the five
 * founders as large 4:5 cards, about three to a screen: the company's logo, the name, the credential.
 * Mittal's and Warikoo's cards play their muted loops while on screen, one at a time (FounderClip); the
 * rest are stills. Ashneer Grover's licensed photo carries its credit.
 */
export function Founders() {
  return (
    <V3Section
      id={c.id}
      title={c.title}
      lead={c.lead}
      className="v3-fdr"
      controls={<V3CarouselControls for="founders-row" />}
    >
      <V3Carousel id="founders-row" label={c.rowLabel}>
        {c.people.map((p) => {
          const sizes = sizesFor(p.photo.width, p.photo.height);
          return (
            <V3Card
              key={p.name}
              ratio="4/5"
              image={p.clip ? undefined : p.photo}
              media={p.clip ? <FounderClip src={p.clip} poster={p.photo} sizes={sizes} /> : undefined}
              logo={p.logo}
              title={p.name}
              body={p.role}
              meta={
                p.credit ? (
                  <a className="v3-fdr-credit" href={p.credit.href} target="_blank" rel="noopener noreferrer">
                    {p.credit.label}
                  </a>
                ) : undefined
              }
              sizes={sizes}
            />
          );
        })}
      </V3Carousel>
    </V3Section>
  );
}
