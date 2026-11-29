import type { CSSProperties } from 'react';

export type V3LogoItem = {
  name: string;
  src: string;
  /** The file's intrinsic size (or any pair with its aspect ratio): sizes the mark, no layout shift. */
  width: number;
  height: number;
  /**
   * Where the mark's ink sits in the file, as fractions of its box: [left, top, right, bottom]. With it,
   * the mark is sized by its ink (inkStyle), not its file: every mark of the set carries the same visual
   * weight and a file's empty padding is trimmed. Measured from the files (alpha > 40).
   */
  ink?: readonly [number, number, number, number];
  /** With `ink`: a stroke-weight correction, set by eye (thin wordmarks > 1, heavy ones < 1). */
  weight?: number;
};

export type V3LogosProps = {
  logos: readonly V3LogoItem[];
  /** Accessible name of the set, e.g. "Recruiters". */
  label: string;
  /** marquee (default): one slow row, paused on hover. grid: a static wrapped row. */
  mode?: 'marquee' | 'grid';
  /** marquee: seconds per loop (default 40). */
  duration?: number;
  className?: string;
};

/** Optical balance: squarish marks a little taller, long wordmarks a little shorter. */
const factor = (w: number, h: number) => {
  const r = w / Math.max(1, h);
  return Math.min(1.25, Math.max(0.85, Math.sqrt(4 / r))).toFixed(3);
};

/**
 * A mark sized by its ink: the ink's height is `INK_K` × the set's logo height (--v3-logo-h) × its ink
 * aspect ratio ^ -0.45 (near equal area: square marks taller, long wordmarks shorter, every mark about the
 * same weight), times the mark's own `weight` correction; the file's empty padding is pulled in with negative margins. 1.385 = 36px of ink for a
 * square mark at the band's 26px logo height.
 */
const INK_K = 1.385;
export function inkStyle(l: {
  width: number;
  height: number;
  ink: readonly [number, number, number, number];
  weight?: number;
}) {
  const [x0, y0, x1, y1] = l.ink;
  const inkW = l.width * (x1 - x0);
  const inkH = l.height * (y1 - y0);
  const f = INK_K * Math.pow(inkW / inkH, -0.45) * (l.weight ?? 1); // ink height, × --v3-logo-h
  const h = f / (y1 - y0); // the file's height, × --v3-logo-h
  const w = h * (l.width / l.height);
  const em = (k: number) => `calc(var(--v3-logo-h) * ${k.toFixed(3)})`;
  return {
    height: em(h),
    marginBlock: `${em(-h * y0)} ${em(-h * (1 - y1))}`,
    marginInline: `${em(-w * x0)} ${em(-w * (1 - x1))}`,
  } as CSSProperties;
}

function Mark({ l, hidden }: { l: V3LogoItem; hidden?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- small static marks (PNG/SVG), sized by CSS
    <img
      src={l.src}
      alt={hidden ? '' : l.name}
      width={l.width}
      height={l.height}
      loading="lazy"
      decoding="async"
      draggable={false}
      className="v3-logo"
      style={
        l.ink
          ? inkStyle({ width: l.width, height: l.height, ink: l.ink, weight: l.weight })
          : ({ '--v3-logo-f': factor(l.width, l.height) } as CSSProperties)
      }
    />
  );
}

/**
 * Logos at a legible size: 32px tall on desktop, 26px on phones (balanced by aspect ratio), monochrome
 * off-white at 80%. Marquee: pure CSS, pauses on hover/focus; reduced motion shows a static wrapped row.
 */
export function V3Logos({ logos, label, mode = 'marquee', duration = 40, className }: V3LogosProps) {
  const cls = ['v3-logos', className].filter(Boolean).join(' ');
  if (mode === 'grid') {
    return (
      <div className={cls} data-mode="grid">
        <ul aria-label={label}>
          {logos.map((l) => (
            <li key={l.src}>
              <Mark l={l} />
            </li>
          ))}
        </ul>
      </div>
    );
  }
  return (
    <div className={cls} data-mode="marquee">
      <div
        className="v3-marquee"
        role="region"
        aria-label={label}
        style={{ '--v3-mq-dur': `${duration}s` } as CSSProperties}
      >
        <div className="v3-marquee-track">
          <ul className="v3-marquee-group">
            {logos.map((l) => (
              <li key={l.src} className="v3-marquee-item">
                <Mark l={l} />
              </li>
            ))}
          </ul>
          <ul className="v3-marquee-group" aria-hidden="true">
            {logos.map((l) => (
              <li key={l.src} className="v3-marquee-item">
                <Mark l={l} hidden />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
