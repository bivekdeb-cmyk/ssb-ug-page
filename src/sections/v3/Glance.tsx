import type { CSSProperties, ReactNode } from 'react';
import { v3Glance } from '@/content/v3/glance';
import { V3Section } from './system';
import './glance.css';

/**
 * At a glance, under the hero: the three facts as large serif figures with their captions, in one calm
 * row on a hairline (a single column on phones), then the PDF's proof bar as a second row of figures on
 * its own hairline, a column per figure (two on phones). No title on screen (one for screen
 * readers).
 *
 * `proof={false}` leaves the proof row out (/v4, where the careers band carries those figures); `facts`
 * replaces the three facts (/v4: a fourth, the hiring partners); `icons` sets an icon over each.
 */
export function Glance({
  proof = true,
  facts,
  icons,
}: {
  proof?: boolean;
  /** The facts in place of the content's (/v4 adds the hiring partners). */
  facts?: readonly { value: string; label: string }[];
  /** An icon over each fact, by position (/v4); decorative. */
  icons?: readonly ReactNode[];
} = {}) {
  const c = v3Glance;
  const items = facts ?? c.facts;
  return (
    <V3Section id={c.id} pad="compact" labelledBy={`${c.id}-title`} className="v3-gl">
      <h2 id={`${c.id}-title`} className="v3-sr">
        {c.title}
      </h2>
      <dl className="v3-gl-row" data-count={items.length}>
        {items.map((f, i) => (
          <div key={f.value} className="v3-gl-fact">
            <dt className="v3-figure v3-gl-value">
              {icons?.[i] ? (
                <span className="v3-gl-icon" aria-hidden="true">
                  {icons[i]}
                </span>
              ) : null}
              {f.value}
            </dt>
            <dd className="v3-body v3-gl-label">{f.label}</dd>
          </div>
        ))}
      </dl>
      {proof ? (
        <dl className="v3-gl-row v3-gl-proof" style={{ '--v3-gl-n': c.proof.length } as CSSProperties}>
          {c.proof.map((f) => (
            <div key={f.value} className="v3-gl-fact">
              <dt className="v3-figure v3-gl-value">{f.value}</dt>
              <dd className="v3-body v3-gl-label">{f.label}</dd>
            </div>
          ))}
        </dl>
      ) : null}
    </V3Section>
  );
}
