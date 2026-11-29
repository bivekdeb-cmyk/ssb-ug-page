import type { CSSProperties } from 'react';
import type { V3CurLogo } from '@/content/v3/curriculum';
// V1's vendored tool marks (Simple Icons, CC0; LobeHub, MIT), set here in one colour
import { TOOL_LOGOS } from '@/sections/curriculum/journey/tool-logos';

/** Optical balance, as the system's card logos: squarish marks a little taller, long wordmarks shorter. */
const logoFactor = (w: number, h: number) => {
  const r = w / Math.max(1, h);
  return Math.min(1.3, Math.max(0.8, Math.sqrt(4 / r))).toFixed(3);
};
// a mark on a wider canvas (`view`): its box takes the mark's ratio, the file covers it, cropped
const factor = (l: V3CurLogo) =>
  ({
    '--v3-logo-f': logoFactor(l.width, l.height),
    ...(l.view
      ? { aspectRatio: `${l.width} / ${l.height}`, objectFit: 'cover', objectPosition: l.view }
      : null),
  }) as CSSProperties;

/**
 * A brand's mark in a card's title spot (in place of its written name): the system's card-logo look
 * (monochrome off-white, one optical height); its alt text is the name, so the heading still reads.
 */
export function TitleLogo({ logo }: { logo: V3CurLogo }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- a small static mark, sized by CSS
    <img
      className="v3-card-logo-img v3-cur-title-logo"
      src={logo.src}
      alt={logo.name}
      width={logo.width}
      height={logo.height}
      loading="lazy"
      decoding="async"
      draggable={false}
      style={factor(logo)}
    />
  );
}

/** A card with no photo: the brand's mark, centred on the forest tile (the card's text names it). */
export function LogoTile({ logo }: { logo: V3CurLogo }) {
  return (
    <span className="v3-cur-logotile">
      {/* eslint-disable-next-line @next/next/no-img-element -- a small static mark, sized by CSS */}
      <img
        src={logo.src}
        alt=""
        width={logo.width}
        height={logo.height}
        loading="lazy"
        decoding="async"
        draggable={false}
        style={factor(logo)}
      />
    </span>
  );
}

/** Marks that turn into a filled box in one colour (Zapier's is its wordmark knocked out of a square). */
const BOXY = new Set(['Zapier']);

/** The PDF's AI logo strip: each tool's mark (one colour) and its name; the last item ("+21") as text. */
export function ToolStrip({ tools, more }: { tools: readonly string[]; more: string }) {
  return (
    <ul className="v3-body v3-cur-tools" aria-label="AI tools">
      {tools.map((t) => {
        const l = BOXY.has(t) ? undefined : TOOL_LOGOS[t];
        return (
          <li key={t} className="v3-cur-tool">
            {l ? (
              <svg
                viewBox={l.vb}
                fillRule={l.evenodd ? 'evenodd' : undefined}
                aria-hidden="true"
                focusable="false"
                dangerouslySetInnerHTML={{ __html: l.svg }}
              />
            ) : null}
            <span>{t}</span>
          </li>
        );
      })}
      <li className="v3-cur-tool v3-cur-tool--more">{more}</li>
    </ul>
  );
}

/** The PDF's stat cards: one left-right row of figure tiles (all five fit on desktop; phones swipe). */
export function StatRow({
  items,
  labelledBy,
}: {
  items: readonly { readonly value: string; readonly label: string }[];
  labelledBy: string;
}) {
  return (
    <ul className="v3-cur-stats" aria-labelledby={labelledBy}>
      {items.map((s) => (
        <li key={s.label} className="v3-cur-stat">
          <p className="v3-figure">{s.value}</p>
          <p className="v3-body">{s.label}</p>
        </li>
      ))}
    </ul>
  );
}
