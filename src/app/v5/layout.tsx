import { Plus_Jakarta_Sans } from 'next/font/google';
import type { ReactNode } from 'react';
import { VariantSwitch } from '@/sections/v4/VariantSwitch';

// The design system's face only: Plus Jakarta Sans, 400-500 here (the page's rule: nothing heavier than
// medium). No serif: /v5 sets /v4's serif titles, hero and figures in the system's sans (./v5.css).
const sans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: 'normal',
  variable: '--v4-jakarta',
  display: 'swap',
});

/**
 * The /v5 shell (2026-12-02, the user's ask): /v4's page, sections and copy, in the SSB design system's
 * own dark mode. It keeps /v4's wrapper class (so every /v4 layout rule applies) and adds .v5-root, which
 * ./v5.css uses to point /v4's colour and type variables at the design system's SSB dark tokens.
 */
export default function V5Layout({ children }: { children: ReactNode }) {
  return (
    <div className={`v4-root v5-root ${sans.variable}`} data-brand="ssb" data-theme="dark">
      {children}
      <VariantSwitch />
    </div>
  );
}
