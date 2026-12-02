import type { ReactNode } from 'react';

/** The /reviewed shell (2026-12-02, the user's ask: a page of its own, no variant switch): the .v6-page wrapper
 *  /v6's dark-theme fixes are scoped to, so the page draws as /v6 does. */
export default function ReviewedLayout({ children }: { children: ReactNode }) {
  return <div className="v6-page reviewed-page">{children}</div>;
}
