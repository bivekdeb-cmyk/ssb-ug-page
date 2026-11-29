'use client';

/**
 * Runs before first paint, as the HTML parses (the inline-script pattern from Next's "preventing flash
 * before hydration" guide). It marks the /v3 root so CSS can hold entrances in their start state, and
 * keeps `--v3-vw` (the window's width without the scrollbar) current, for rows that bleed off the page.
 * Rendered as the first child of the root; `text/plain` on the client so a soft navigation never runs it.
 */
const SCRIPT = `(function(){var s=document.currentScript,r=s&&s.parentElement;if(!r)return;r.setAttribute('data-v3-js','');var d=document.documentElement,w=function(){r.style.setProperty('--v3-vw',d.clientWidth+'px')};w();try{new ResizeObserver(w).observe(d)}catch(e){addEventListener('resize',w)}})()`;

export function V3Boot() {
  return (
    <script
      type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: SCRIPT }}
    />
  );
}
