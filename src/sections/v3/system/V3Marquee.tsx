import type { CSSProperties, ReactNode } from 'react';

export type V3MarqueeProps = {
  children: ReactNode;
  label: string;
  duration?: number;
  reverse?: boolean;
  gap?: string;
  /** @deprecated ignored (the edges always fade) */
  fade?: boolean;
  className?: string;
};

/**
 * @deprecated Use V3Logos. A slow endless row of any nodes, kept for old sections (same CSS as V3Logos'
 * marquee).
 */
export function V3Marquee({ children, label, duration = 40, reverse, gap, className }: V3MarqueeProps) {
  const style = { '--v3-mq-dur': `${duration}s`, ...(gap ? { '--v3-mq-gap': gap } : {}) } as CSSProperties;
  const list = (Array.isArray(children) ? children : [children]).flat();
  const items = list.map((c, i) => (
    <li key={i} className="v3-marquee-item">
      {c}
    </li>
  ));
  return (
    <div
      className={['v3-marquee', className].filter(Boolean).join(' ')}
      role="region"
      aria-label={label}
      data-reverse={reverse ? '' : undefined}
      style={style}
    >
      <div className="v3-marquee-track">
        <ul className="v3-marquee-group">{items}</ul>
        <ul className="v3-marquee-group" aria-hidden="true" inert>
          {items}
        </ul>
      </div>
    </div>
  );
}
