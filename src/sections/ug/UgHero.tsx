/**
 * The UG first fold (2026-11-25, the user's ask: "make it premium, keep every piece of content").
 *
 * One cinematic frame, inset from the window as the site's other frames: the campus film fills it,
 * a deep shade rises from its foot so the words sit on near-black. At the foot of the frame, left
 * aligned on one edge:
 *   - the eyebrow, in the page's eyebrow style
 *   - the headline, its closing phrase ("founders & business leaders") in the brand's mint
 *   - the three promises as one quiet line
 *   - the two actions, the design system's own primary and secondary buttons
 * Under a hairline: the three facts split by hairlines, then two credits, each a small label over its
 * value: the leaders' marks in white, each at one visual weight, and the backers by name.
 * Phones: the same order, the film above the words.
 *
 * Copy: content/deck.ts (deckHero). Film: the PGP page's until the UG film arrives.
 */
import type * as React from 'react';
import { Button } from '@kishanscaler/ssx-ui';
import { ArrowUpRight, DownloadSimple } from '@phosphor-icons/react/ssr';

import type { HeroFrameContent } from '@/content/home';
import './ug-hero.css';

/** The organisations behind the faculty: their own wordmarks, drawn white. */
// Each mark drawn at one visual weight: the same area of ink, from its proportions (width over height,
// from the file's viewBox) and how much of its box it fills (`ink`: thin serif wordmarks need more
// room to weigh as much as a heavy mark). Heights in px, at desktop; phones scale them down in CSS.
const INK_AREA = 1900;
const LEADERS = [
  { name: 'McKinsey & Company', src: '/logos/mckinsey.svg', ratio: 7.03, ink: 1.3 },
  { name: 'BCG', src: '/logos/bcg.svg', ratio: 2.39, ink: 0.7 },
  { name: 'Bain & Company', src: '/logos/bain.svg', ratio: 7.87, ink: 1.3 },
  { name: 'Google', src: '/logos/google.svg', ratio: 3.3, ink: 1 },
  { name: 'Meta', src: '/logos/meta.svg', ratio: 4.96, ink: 0.75 },
  { name: 'OpenAI', src: '/logos/openai.svg', ratio: 3.72, ink: 0.95 },
].map((l) => ({ ...l, height: Math.round(Math.sqrt((INK_AREA * l.ink) / l.ratio)) }));

/** A small label over each of the three facts, in the deck's order (DRAFT: ours). */
const FACT_LABELS = ['Duration', 'Campus', 'Cohort'];

/** The headline with its closing phrase lit: everything from "founders" on, when the line has it. */
function Headline({ text }: { text: string }) {
  const at = text.indexOf('founders');
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <span className="ugh-accent">{text.slice(at).replace(/\.$/, '')}</span>
    </>
  );
}

export function UgHero({ content: c, title }: { content: HeroFrameContent; title?: string }) {
  return (
    <section className="ugh" aria-labelledby="ugh-title" data-brand="ssb" data-theme="dark">
      <div className="ugh-frame">
        <video className="ugh-film" src={c.video.src} poster={c.video.poster} autoPlay muted loop playsInline preload="auto" aria-hidden="true" />
        <div className="ugh-shade" aria-hidden="true" />

        <div className="ugh-body">
          <div className="ugh-copy">
            <p className="ugh-eyebrow">{c.eyebrow}</p>
            <h1 id="ugh-title" className="ugh-title">
              <Headline text={title ?? c.title} />
            </h1>
            <ul className="ugh-promises" aria-label="Highlights">
              {c.line.map((phrase) => (
                <li key={phrase}>{phrase}</li>
              ))}
            </ul>
            <div className="ugh-actions">
              <Button asChild size="lg" variant="primary">
                <a href={c.primaryCta.href}>
                  {c.primaryCta.label}
                  <ArrowUpRight weight="bold" aria-hidden="true" />
                </a>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <a href={c.secondaryCta.href}>
                  <DownloadSimple weight="bold" aria-hidden="true" />
                  {c.secondaryCta.label}
                </a>
              </Button>
            </div>
          </div>

          <div className="ugh-ledger">
            <dl className="ugh-facts">
              {c.facts.map((f, i) => (
                <div key={f.value}>
                  {/* what each fact is, as a small label over it (ours: the deck gives the facts only) */}
                  <span className="ugh-fact-k">{FACT_LABELS[i]}</span>
                  <dt>{f.value}</dt>
                  <dd>{f.caption}</dd>
                </div>
              ))}
            </dl>
            <div className="ugh-credits">
              <div className="ugh-credit">
                <p className="ugh-credit-k">{c.logosLabel}</p>
                {/* the leaders' marks in a slow ticker (the user's ask): one set read by screen readers,
                    the moving copies hidden from them; held on hover, still under reduced motion */}
                <ul className="sr-only">
                  {LEADERS.map((l) => (
                    <li key={l.name}>{l.name}</li>
                  ))}
                </ul>
                <div className="ugh-ticker" aria-hidden="true">
                  <div className="ugh-ticker-track">
                    {[0, 1].map((copy) => (
                      <ul key={copy} className="ugh-logos">
                        {LEADERS.map((l) => (
                          <li key={l.name}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={l.src} alt="" loading="eager" decoding="async" style={{ '--logo-h': `${l.height}px` } as React.CSSProperties} />
                          </li>
                        ))}
                      </ul>
                    ))}
                  </div>
                </div>
              </div>
              {c.backedBy ? (
                <div className="ugh-credit">
                  <p className="ugh-credit-k">Backed by</p>
                  <p className="ugh-backers">{c.backedBy.replace(/^Backed by\s*/i, '').replace(/, ([^,]+)$/, ' & $1')}</p>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
