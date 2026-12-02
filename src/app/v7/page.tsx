import { redirect } from 'next/navigation';

/** /v7 moved to /reviewed (2026-12-02, the user's ask: the reviewed page on its own); old links land there. */
export default function V7Page() {
  redirect('/reviewed');
}
