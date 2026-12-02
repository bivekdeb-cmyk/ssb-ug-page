import type { ReactNode } from 'react';
import { VariantSwitch } from '@/sections/v4/VariantSwitch';

/** The /v6 shell: the page as it is (the root layout's fonts and sheets) in a .v6-page wrapper, which
 *  ./v6.css scopes its dark-theme fixes to, with the variant switch. */
export default function V6Layout({ children }: { children: ReactNode }) {
  return (
    <div className="v6-page">
      {children}
      <VariantSwitch />
    </div>
  );
}
