import { v4_tickerEyebrow, v4_tickerLogos, type V4TickerLogo } from '@/content/v4';
import { inkStyle } from '@/sections/v3/system/V3Logos';
import './logo-ticker.css';

function Logo({ l, hidden }: { l: V4TickerLogo; hidden?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- small static marks (SVG/PNG), sized by their ink
    <img
      src={l.src}
      alt={hidden ? '' : l.name}
      width={l.width}
      height={l.height}
      loading="lazy"
      decoding="async"
      draggable={false}
      className="v4lt-logo"
      style={inkStyle(l)}
    />
  );
}

/**
 * /v4's careers band, its last row (2026-11-29, the user's reference: scaler.com's SST page): a centred caps
 * eyebrow, then the recruiters' logos sliding between two hairlines that run the window's full width. Every
 * mark is sized by its ink (V3Logos' inkStyle, the hero band's sizing) and set in one off-white. Two rows
 * (the list's halves), the first sliding left and the second right; pure CSS, each a slow loop over a doubled
 * set. Under reduced motion, both rows static, wrapped and centred.
 */
export function LogoTicker({
  eyebrow = v4_tickerEyebrow,
  logos = v4_tickerLogos,
}: {
  eyebrow?: string;
  logos?: readonly V4TickerLogo[];
}) {
  // two rows (2026-11-29, the user's ask): the first half of the list slides left, the second right
  const half = Math.ceil(logos.length / 2);
  const rows = [logos.slice(0, half), logos.slice(half)];
  return (
    <div className="v4lt" role="region" aria-label={eyebrow}>
      <p className="v4lt-eyebrow">{eyebrow}</p>
      <div className="v4lt-rail">
        {rows.map((row, r) => (
          <div key={r} className="v4lt-track" data-dir={r ? 'right' : 'left'}>
            <ul className="v4lt-group">
              {row.map((l) => (
                <li key={l.src} className="v4lt-item">
                  <Logo l={l} />
                </li>
              ))}
            </ul>
            <ul className="v4lt-group" aria-hidden="true">
              {row.map((l) => (
                <li key={l.src} className="v4lt-item">
                  <Logo l={l} hidden />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
