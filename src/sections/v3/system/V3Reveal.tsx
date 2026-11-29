'use client';

import { useRef, type CSSProperties, type ReactNode } from 'react';
import { prefersReduced, useIsoLayoutEffect } from './motion';

export type V3RevealProps = {
  as?: 'div' | 'section' | 'ul' | 'ol' | 'dl' | 'p' | 'figure' | 'header' | 'footer' | 'span';
  /** Seconds after it enters (at most 0.15). */
  delay?: number;
  id?: string;
  className?: string;
  children: ReactNode;
  /** @deprecated ignored (the rise is always 12px) */
  y?: number;
  /** @deprecated ignored (one block, one fade) */
  stagger?: number;
  /** @deprecated ignored (always at 90% of the viewport) */
  start?: string;
};

/* ── one shared watcher for every armed block ────────────────────────────────────────────────────
   An armed block (data-v3-reveal="") is the only hidden state on the page. It shows (="in") the first
   time its top is above 90% of the viewport, checked by an IntersectionObserver whose root runs far
   above and to the sides of the viewport (so a block a jump or a fast scroll carried past, or one off to
   the side in a row, counts as entered), and again on a slow poll (timers run even where frames don't:
   a background pane, an occluded window), resize, hash change, back/forward (pageshow, popstate) and
   the tab coming back. Shown blocks drop the attribute after the fade's length, so their end state
   never depends on a transition finishing. Nothing here can leave a block hidden on screen. */
const LINE = 0.9;
const FADE_MS = 700; // the fade (0.5s) + the longest delay (0.15s) + a margin
const armed = new Set<HTMLElement>();
let io: IntersectionObserver | null = null;
let poll = 0;

function show(el: HTMLElement) {
  if (!armed.delete(el)) return;
  io?.unobserve(el);
  void el.offsetWidth; // commit the start state, so the change below transitions
  el.setAttribute('data-v3-reveal', 'in');
  window.setTimeout(() => {
    if (el.getAttribute('data-v3-reveal') === 'in') el.removeAttribute('data-v3-reveal');
  }, FADE_MS);
  if (!armed.size) stop();
}

function check() {
  const line = window.innerHeight * LINE;
  armed.forEach((el) => {
    if (el.getBoundingClientRect().top < line) show(el);
  });
}

function start() {
  if (poll) return;
  poll = window.setInterval(check, 400);
  addEventListener('resize', check);
  addEventListener('hashchange', check);
  addEventListener('popstate', check);
  addEventListener('pageshow', check);
  document.addEventListener('visibilitychange', check);
}

function stop() {
  if (!poll) return;
  window.clearInterval(poll);
  poll = 0;
  removeEventListener('resize', check);
  removeEventListener('hashchange', check);
  removeEventListener('popstate', check);
  removeEventListener('pageshow', check);
  document.removeEventListener('visibilitychange', check);
}

function arm(el: HTMLElement) {
  io ??= new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && show(e.target as HTMLElement)),
    { rootMargin: `100000px 100000px -${Math.round((1 - LINE) * 100)}% 100000px` },
  );
  armed.add(el);
  el.setAttribute('data-v3-reveal', '');
  io.observe(el);
  start();
}

function disarm(el: HTMLElement) {
  armed.delete(el);
  io?.unobserve(el);
  if (!armed.size) stop();
}

/** Arm only if it is still unseen, in a visible tab, with motion allowed. */
const canArm = (el: HTMLElement) =>
  !prefersReduced() &&
  document.visibilityState === 'visible' &&
  el.getBoundingClientRect().top >= window.innerHeight * LINE;

/**
 * The page's one entrance: fade up 12px over 0.5s (ease-out), once, when the block's top crosses 90%
 * of the viewport. CSS-first: the block is visible in the HTML and stays visible unless, after
 * hydration, it starts below that line in a visible tab with motion allowed; only then is it held in
 * the start state (below the fold, unseen) until it enters. A block on screen (or above it) at load,
 * after an anchor jump or a restored scroll, never fades. Reduced motion: nothing moves.
 */
export function V3Reveal({ as: Tag = 'div', delay = 0, id, className, children }: V3RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || !canArm(el)) return; // in view (or above) at load: leave it
    // arm on the first frame after hydration: where no frame ever renders, nothing is ever hidden
    let armedHere = false;
    const raf = requestAnimationFrame(() => {
      if (!canArm(el)) return;
      armedHere = true;
      arm(el);
    });
    return () => {
      cancelAnimationFrame(raf);
      if (armedHere) disarm(el);
      el.removeAttribute('data-v3-reveal');
    };
  }, []);

  const Any = Tag as 'div';
  const style = delay ? ({ '--v3-reveal-delay': `${Math.min(delay, 0.15)}s` } as CSSProperties) : undefined;
  return (
    <Any ref={ref as React.Ref<HTMLDivElement>} id={id} className={className} style={style}>
      {children}
    </Any>
  );
}
