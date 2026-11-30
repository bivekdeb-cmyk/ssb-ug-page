import type { ReactNode } from 'react';
import { v3Hero } from '@/content/v3/hero';
import { HeroFilm } from './hero/HeroFilm';
import { HeroTitle } from './hero/HeroTitle';
import { V3Button, V3Logos, V3Reveal } from './system';
import { inkStyle } from './system/V3Logos';
import './hero.css';

/**
 * Hero: the film full-bleed under a bottom scrim; at the lower left the Display headline, one Meta line
 * and the two actions, the pause/play at their right. Along the frame's bottom edge one band on a
 * hairline: "Built by 100+ industry leaders from" with the logos turning past, and "Backed by" with the
 * three backers (phones: the band sits on the ground just under the film, still in the first screen).
 * `?hero=2|3` picks the PDF's other headlines.
 *
 * `ctas`: optional actions in place of /v3's two pill buttons (/v4 passes V1's ssx-ui buttons); left out,
 * /v3's own render.
 */
export function Hero({
  ctas,
  titles,
  leaders,
  note,
}: {
  /** A line under the actions (/v4, 2026-11-30: the early bird's deadline, as the SSB hero has its own). */
  note?: ReactNode;
  ctas?: ReactNode;
  /** In place of the leaders' scrolling logos (/v4, 2026-11-30: the SSB page's white tiles); /v3 keeps its own. */
  leaders?: ReactNode;
  /** Another page's headline (/v4, 2026-11-29), in the content's `titles` shape; /v3 keeps its own. */
  titles?: readonly string[];
} = {}) {
  const c = v3Hero;
  const band = (
    <V3Reveal className="v3-hero-band" delay={0.1}>
      <div className="v3-hero-band-group v3-hero-band-leaders">
        <p className="v3-eyebrow v3-hero-band-label">{c.leaders.label}</p>
        {leaders ?? <V3Logos logos={c.leaders.logos} label="Industry leaders’ companies" duration={45} />}
      </div>
      <div className="v3-hero-band-group">
        <p className="v3-eyebrow v3-hero-band-label" id="top-backers">
          {c.backers.label}
        </p>
        <ul className="v3-logos v3-hero-backers" aria-labelledby="top-backers">
          {c.backers.items.map((b) => (
            <li key={b.name}>
              {b.logo ? (
                // eslint-disable-next-line @next/next/no-img-element -- small static marks (SVG), sized by CSS
                <img
                  src={b.logo.src}
                  alt={b.name}
                  width={b.logo.width}
                  height={b.logo.height}
                  decoding="async"
                  draggable={false}
                  className="v3-logo"
                  style={inkStyle(b.logo)}
                />
              ) : (
                <span className="v3-card-title v3-hero-backer-name">{b.name}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </V3Reveal>
  );
  return (
    <section id={c.id} className="v3-hero" aria-labelledby="top-title">
      <HeroFilm film={c.video} band={band}>
        <V3Reveal className="v3-hero-copy">
          <HeroTitle id="top-title" titles={titles ?? c.titles} />
          <ul className="v3-hero-points">
            {c.points.map((pt) => (
              <li key={pt} className="v3-hero-point">
                {pt}
              </li>
            ))}
          </ul>
          <div className="v3-hero-ctas">
            {ctas ?? (
              <>
                <V3Button href={c.primaryCta.href}>{c.primaryCta.label}</V3Button>
                <V3Button href={c.secondaryCta.href} variant="secondary">
                  {c.secondaryCta.label}
                </V3Button>
              </>
            )}
          </div>
          {note ? <p className="v3-hero-note">{note}</p> : null}
        </V3Reveal>
      </HeroFilm>
    </section>
  );
}
