'use client';

/**
 * A photo stage with its own navigation, in the curriculum rail's language (a numbered list, the one on
 * show marked in mint): one item to a slide, its photo full-bleed, its words over a dark fade at the
 * foot. Two layouts:
 *   side    the list at the left, the stage at the right (the six pillars)
 *   strip   the stage full width, the items as photo tabs under it (the global immersions)
 * Phones: the list becomes a row scrolled sideways over the stage, and the words sit under the photo
 * instead of on it. Tabs follow the ARIA tab pattern (arrow keys move, the panel is labelled by its tab).
 * Nothing moves on its own, and a slide changes at once (the page's calm entrance holds keyframe
 * animations until a section arrives, which left a newly shown slide's words at their start).
 */
import * as React from 'react';
import { CheckIcon } from '@phosphor-icons/react';

import './showcase.css';

export type ShowcaseItem = {
  /** The tab's label, and the slide's title. */
  title: string;
  /** A short line under the tab's label (side layout) or on the photo tab (strip layout). */
  note?: string;
  /** A chip over the slide's title ("Startup hub"). */
  tag?: string;
  line: string;
  points?: string[];
  image: string;
  /** A headline figure on a glass plate at the photo's top (the pillars). */
  stat?: { value: string; label: string };
  /** Real examples of it, as small photo cards across the slide's foot (the pillars). */
  examples?: { image: string; title: string; text: string }[];
  /** object-position, to keep the subject in the crop. */
  position?: string;
};

export function Showcase({ id, items, layout, label }: { id: string; items: ShowcaseItem[]; layout: 'side' | 'strip'; label: string }) {
  const [active, setActive] = React.useState(0);
  const tabs = React.useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent) => {
    const step = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + items.length) % items.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="ug-sc" data-layout={layout}>
      <div className="ug-sc-tabs" role="tablist" aria-label={label} aria-orientation={layout === 'side' ? 'vertical' : 'horizontal'} onKeyDown={onKey}>
        {items.map((it, i) => (
          <button
            key={it.title}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${id}-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            className="ug-sc-tab"
            onClick={() => setActive(i)}
          >
            {layout === 'strip' ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="ug-sc-thumb" src={it.image} alt="" loading="lazy" decoding="async" style={it.position ? { objectPosition: it.position } : undefined} />
            ) : (
              <span className="ug-sc-num">{String(i + 1).padStart(2, '0')}</span>
            )}
            <span className="ug-sc-tab-copy">
              <span className="ug-sc-tab-title">{it.title}</span>
              {it.note ? <span className="ug-sc-tab-note">{it.note}</span> : null}
            </span>
          </button>
        ))}
      </div>

      <div className="ug-sc-stage">
        {items.map((it, i) => (
          <article
            key={it.title}
            role="tabpanel"
            id={`${id}-panel-${i}`}
            aria-labelledby={`${id}-tab-${i}`}
            className="ug-sc-slide"
            data-on={i === active || undefined}
            hidden={i !== active}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="ug-sc-photo" src={it.image} alt="" loading={i === 0 ? 'eager' : 'lazy'} decoding="async" style={it.position ? { objectPosition: it.position } : undefined} />
            {it.stat ? (
              <p className="ug-sc-stat">
                <span className="ug-sc-stat-v">{it.stat.value}</span>
                <span className="ug-sc-stat-l">{it.stat.label}</span>
              </p>
            ) : null}
            <div className="ug-sc-copy" data-rich={it.examples ? '' : undefined}>
              <p className="ug-sc-kicker">
                {layout === 'side' ? <span className="ug-sc-count">{String(i + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</span> : null}
                {it.tag ? <span className="ug-sc-tag">{it.tag}</span> : null}
              </p>
              <h3 className="ug-sc-title">{it.title}</h3>
              <p className="ug-sc-line">{it.line}</p>
              {it.points ? (
                <ul className="ug-sc-points">
                  {it.points.map((pt) => (
                    <li key={pt}>
                      <CheckIcon weight="bold" aria-hidden="true" />
                      {pt}
                    </li>
                  ))}
                </ul>
              ) : null}
              {it.examples ? (
                <div className="ug-sc-examples">
                  <p className="ug-sc-examples-k">Real examples</p>
                  <ul>
                    {it.examples.map((ex) => (
                      <li key={ex.title}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={ex.image} alt="" loading="lazy" decoding="async" />
                        <span>
                          <b>{ex.title}</b>
                          <small>{ex.text}</small>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
