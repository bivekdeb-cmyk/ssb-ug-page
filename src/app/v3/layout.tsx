import type { Metadata } from 'next';
import { Schibsted_Grotesk, Source_Serif_4 } from 'next/font/google';
import type { ReactNode } from 'react';
import { V3Boot } from '@/sections/v3/system/V3Boot';
import '@/sections/v3/system/tokens.css';
import '@/sections/v3/system/reset.css';
import '@/sections/v3/system/primitives.css';

// The display face of /v3 ("Paper & Forest"): Source Serif 4, variable (weight + optical size, so large
// sizes get the Display cut). Upright only: /v3 sets no italics. Light (300–350) at display sizes.
const serif = Source_Serif_4({
  subsets: ['latin'],
  weight: 'variable',
  style: 'normal',
  axes: ['opsz'],
  variable: '--v3-serif',
  display: 'swap',
});

// Text, UI and labels on /v3: Schibsted Grotesk (a /v3-only variable; --v3-f-sans points at it, with V1's
// Plus Jakarta Sans as the fallback).
const sans = Schibsted_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: 'normal',
  variable: '--v3-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'UG Programme · Scaler School of Business',
};

/**
 * The /v3 shell. The root layout owns <html> (and pins it to V1's dark theme); this wrapper is the /v3
 * root: it carries the two faces' variables and the design system's tokens (.v3-root, one dark ground).
 * V3Boot's inline script marks it before first paint.
 */
export default function V3Layout({ children }: { children: ReactNode }) {
  return (
    <div
      className={`v3-root ${serif.variable} ${sans.variable}`}
      data-v3-root=""
      data-brand="ssb"
      data-theme="dark"
      suppressHydrationWarning
    >
      <V3Boot />
      {children}
    </div>
  );
}
