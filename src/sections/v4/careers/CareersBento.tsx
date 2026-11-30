import { Button, Container, Heading, Section } from '@kishanscaler/ssx-ui';
import { DownloadSimple } from '@phosphor-icons/react/ssr';

import { v4_careers } from '@/content/v4';
import { Title } from '@/sections/shared/Title';
import './careers-bento.css';

/**
 * /v4's careers band (2026-11-29, the user's reference: scaler.com's SST career bento), in V4's forest. On a
 * 12-column grid at desktop: the wide card (the founding PGP cohort's three outcomes as a stacked list of
 * serif figures at the left, the cohort's photo filling the right half), two figure cards under it, and the tall photo-led card at the right
 * (the convocation over the internship figure). Tablets: two columns, the wide card across both. Phones: a
 * two-column bento (the wide card with its stats in three columns, the two figure cards side by side, the
 * tall card as a landscape card). Nothing behind hover or click; no gradients. The heading keeps DeckOutcomes' id, which V1's bottom
 * nav targets (`placements-showcase-title`).
 */
export function CareersBento({
  content = v4_careers,
  id = 'placements-showcase',
}: {
  content?: typeof v4_careers;
  id?: string;
} = {}) {
  const c = content;
  const w = c.cohort;

  return (
    <Section density="roomy" aria-labelledby={`${id}-title`} className="v4cb">
      <Container>
        <div className="v4cb-head">
          <Heading as="p" size="eyebrow" className="text-content-brand">
            {c.eyebrow}
          </Heading>
          <Heading as="h2" size="display" id={`${id}-title`}>
            <Title text={c.title} />
          </Heading>
          {c.lead ? <p className="v4cb-lead">{c.lead}</p> : null}
        </div>

        <div className="v4cb-grid">
          <article className="v4cb-card v4cb-wide">
            <div className="v4cb-wide-copy">
              <p className="v4cb-src">
                <span className="v4cb-tag">{w.tag}</span>
                <span className="v4cb-src-t">{w.source}</span>
              </p>
              <dl className="v4cb-stats">
                {w.stats.map((st) => (
                  <div key={st.value} className="v4cb-stat">
                    <dt className="v4cb-stat-v">{st.value}</dt>
                    <dd className="v4cb-stat-l">{st.label}</dd>
                  </div>
                ))}
              </dl>
              <div className="v4cb-actions">
                <Button asChild size="lg" variant="secondary" className="v4cb-cta">
                  <a href={w.cta.href}>
                    <DownloadSimple weight="bold" aria-hidden="true" />
                    {w.cta.label}
                  </a>
                </Button>
              </div>
            </div>
            <div className="v4cb-photo v4cb-wide-photo">
              {/* the reference's melt: a blurred copy under the sharp photo where it fades into the card */}
              {/* eslint-disable-next-line @next/next/no-img-element -- decorative copy */}
              <img
                className="v4cb-blur"
                src={w.image.src}
                alt=""
                aria-hidden="true"
                width={w.image.width}
                height={w.image.height}
                style={{ objectPosition: w.image.position }}
                loading="lazy"
                decoding="async"
              />
              {/* eslint-disable-next-line @next/next/no-img-element -- fills its box */}
              <img
                className="v4cb-sharp"
                src={w.image.src}
                alt={w.image.alt}
                width={w.image.width}
                height={w.image.height}
                style={{ objectPosition: w.image.position }}
                loading="lazy"
                decoding="async"
              />
            </div>
          </article>

          {c.figures.map((f, i) => (
            <article key={f.value} className="v4cb-card v4cb-fig" data-i={i}>
              <p className="v4cb-tag">{f.tag}</p>
              <p className="v4cb-figure">{f.value}</p>
              <p className="v4cb-label">{f.label}</p>
            </article>
          ))}

          <article className="v4cb-card v4cb-tall">
            <div className="v4cb-photo v4cb-tall-photo">
              {/* eslint-disable-next-line @next/next/no-img-element -- decorative copy */}
              <img
                className="v4cb-blur"
                src={c.tall.image.src}
                alt=""
                aria-hidden="true"
                width={c.tall.image.width}
                height={c.tall.image.height}
                style={{ objectPosition: c.tall.image.position }}
                loading="lazy"
                decoding="async"
              />
              {/* eslint-disable-next-line @next/next/no-img-element -- fills its box */}
              <img
                className="v4cb-sharp"
                src={c.tall.image.src}
                alt={c.tall.image.alt}
                width={c.tall.image.width}
                height={c.tall.image.height}
                style={{ objectPosition: c.tall.image.position }}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="v4cb-tall-copy">
              <p className="v4cb-tag">{c.tall.tag}</p>
              <p className="v4cb-figure">{c.tall.value}</p>
              <p className="v4cb-label">{c.tall.label}</p>
              {c.tall.cta ? (
                <a className="v4cb-link" href={c.tall.cta.href}>
                  <DownloadSimple weight="bold" aria-hidden="true" />
                  {c.tall.cta.label}
                </a>
              ) : null}
              {c.tall.note ? <p className="v4cb-note">{c.tall.note}</p> : null}
            </div>
          </article>
        </div>
      </Container>
    </Section>
  );
}
