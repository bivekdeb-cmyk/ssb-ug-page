'use client';

import { usePathname } from 'next/navigation';
import './variant-switch.css';

/**
 * The /v4 ↔ /v5 switch (2026-12-02, the user's ask: a variant of /v4 in the SSB design system's own dark
 * mode, with a toggle to compare the two). A small fixed pill at the left edge; each half is a plain link,
 * the current page's half pressed. Rendered by both pages' layouts.
 */
const VARIANTS = [
  { href: '/v4', label: 'Forest' },
  { href: '/v5', label: 'SSB dark' },
  // /v6 (2026-12-02): the same page on the SSB main page's own sections, in the system's dark theme
  { href: '/v6', label: 'SSB main' },
  // /v7 (2026-12-02): /v6 with the team's review applied (content only)
  { href: '/v7', label: 'Reviewed' },
] as const;

export function VariantSwitch() {
  const path = usePathname();
  return (
    <nav className="vsw" aria-label="Page variant">
      {VARIANTS.map((v) => {
        const on = path === v.href || path?.startsWith(`${v.href}/`);
        return (
          <a key={v.href} href={v.href} className="vsw-opt" aria-current={on ? 'page' : undefined}>
            {v.label}
          </a>
        );
      })}
    </nav>
  );
}
