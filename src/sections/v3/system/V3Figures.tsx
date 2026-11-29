import type { ReactNode } from 'react';

export type V3FigureItem = {
  value: string;
  label: ReactNode;
  /** A tag under the label, in Meta (a school or programme: "SST", "SSB PGP"). */
  meta?: ReactNode;
};

export type V3FiguresProps = {
  items: readonly V3FigureItem[];
  /** Accessible name of the list (optional). */
  label?: string;
  className?: string;
};

/**
 * Figures: a two-column grid (phones too) of a serif Figure over a Body label (and an optional Meta tag),
 * a hairline above each.
 */
export function V3Figures({ items, label, className }: V3FiguresProps) {
  return (
    <dl className={['v3-figs', className].filter(Boolean).join(' ')} aria-label={label}>
      {items.map((it) => (
        <div key={it.value} className="v3-fig">
          <dt className="v3-figure">{it.value}</dt>
          <dd className="v3-body">{it.label}</dd>
          {it.meta ? <dd className="v3-meta">{it.meta}</dd> : null}
        </div>
      ))}
    </dl>
  );
}
