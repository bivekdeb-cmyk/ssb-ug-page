import * as React from 'react';
import './tone.css';

/**
 * One section's tone on the tone variant (/v8, 2026-10-28, the user's ask): light sections stay on the
 * page's white; dark ones become a dark island (`data-brand` and `data-theme` on the same element, as
 * the design system needs), on the dark page ground. `data-section-tone` is what the navbar reads
 * (`SsbNavbar followTone`) to take the tone of the section passing under it.
 */
export function Tone({
  dark = true,
  green = false,
  children,
}: {
  dark?: boolean;
  /** UG (2026-11-27, the stakeholders' ask): a band on the brand's deep green, to break the dark page up.
      A dark tone underneath, so every dark-section fix applies; tone.css swaps its grounds for greens. */
  green?: boolean;
  children: React.ReactNode;
}) {
  return dark || green ? (
    <div className={green ? 'tn tn-dark tn-green' : 'tn tn-dark'} data-section-tone="dark" data-brand="ssb" data-theme="dark">
      {children}
    </div>
  ) : (
    <div className="tn" data-section-tone="light">
      {children}
    </div>
  );
}
