import { Plus_Jakarta_Sans, Source_Serif_4 } from 'next/font/google';
import type { ReactNode } from 'react';
import { VariantSwitch } from '@/sections/v4/VariantSwitch';

// /v3's serif (src/app/v3/layout.tsx), on /v4 too: Source Serif 4 (variable, optical sizing, upright only)
// for titles, the hero and figures. Everything else in V1's Plus Jakarta Sans (2026-11-29, the user's ask).
const serif = Source_Serif_4({
  subsets: ['latin'],
  weight: 'variable',
  style: 'normal',
  axes: ['opsz'],
  variable: '--v3-serif',
  display: 'swap',
});

// Plus Jakarta Sans, 400-600 (V4 sets nothing heavier: the user's ask, "no bold, semibold at most"). The
// root layout's instance still carries 700 under the same family name, so v4.css caps the weights itself.
const sans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: 'normal',
  variable: '--v4-jakarta',
  display: 'swap',
});

/**
 * The /v4 shell: V1's page in /v3's type and colours. The root layout owns <html> (pinned to the dark
 * theme); this wrapper carries the two faces' variables, and ./v4.css hangs every override off it.
 */
export default function V4Layout({ children }: { children: ReactNode }) {
  return (
    <div className={`v4-root ${serif.variable} ${sans.variable}`}>
      {children}
      {/* the switch to /v5, the same page in the design system's dark mode (2026-12-02) */}
      <VariantSwitch />
    </div>
  );
}
