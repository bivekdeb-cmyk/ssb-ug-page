import type { CSSProperties, ReactNode } from 'react';
import { Source_Serif_4 } from 'next/font/google';

// The forest variant: SSB UG (ssb-ug-ui, UG Dark) switched on for this route only, with its serif.
const serif = Source_Serif_4({ subsets: ['latin'], axes: ['opsz'], variable: '--ug-serif', display: 'swap' });

export default function ForestLayout({ children }: { children: ReactNode }) {
  return (
    <div
      data-system="ug"
      className={serif.variable}
      style={{ '--font-family-serif': "var(--ug-serif), Georgia, 'Times New Roman', serif" } as CSSProperties}
    >
      {children}
    </div>
  );
}
