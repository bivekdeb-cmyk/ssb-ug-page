import type { ReactNode } from 'react';
import { VariantSwitch } from '@/sections/v4/VariantSwitch';

/** The /v7 shell: /v6's (the .v6-page wrapper its dark-theme fixes are scoped to), with the variant switch. */
export default function V7Layout({ children }: { children: ReactNode }) {
  return (
    <div className="v6-page v7-page">
      {children}
      <VariantSwitch />
    </div>
  );
}
