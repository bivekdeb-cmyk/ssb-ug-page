'use client';

import { useEffect, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { offsetPx } from '@/lib/motion-offset';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Motion helpers. The system itself needs only `prefersReduced` and `useIsoLayoutEffect`: the one
 * entrance is V3Reveal (CSS), the carousels scroll natively.
 *
 * DEPRECATED (old sections only; remove when unused): gsap, ScrollTrigger, SplitText, offsetPx,
 * enterOnce, onV3Ready, isV3Ready, finePointer, v3Ease, v3Dur, V3_START, V3_MAX_STAGGER, V3_MAX_DELAY.
 */
export { gsap, ScrollTrigger, SplitText, offsetPx };

/** useLayoutEffect in the browser (arms before paint), useEffect on the server (no warning). */
export const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** @deprecated */
export const finePointer = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
/** @deprecated */
export const v3Ease = {
  out: 'quart.out',
  inOut: 'power3.inOut',
  soft: 'power2.out',
  magnet: 'power3.out',
} as const;
/** @deprecated */
export const v3Dur = { line: 0.5, media: 0.5, reveal: 0.5, count: 0, fast: 0.15 } as const;
/** @deprecated */
export const V3_MAX_STAGGER = 0.05;
/** @deprecated */
export const V3_MAX_DELAY = 0.15;
/** @deprecated */
export const V3_START = 'top 90%';

/** @deprecated There is no preloader: always ready. */
export const isV3Ready = () => true;
/** @deprecated Runs `cb` at once. */
export function onV3Ready(cb: () => void): () => void {
  cb();
  return () => {};
}

/**
 * @deprecated Use V3Reveal. Arms `el` (arm), removes `data-v3-pending`, then plays once when it enters.
 */
export function enterOnce(
  el: HTMLElement,
  {
    arm,
    play,
    start = V3_START,
    trigger,
  }: { arm?: () => void; play: () => void; start?: string; trigger?: Element },
): () => void {
  if (prefersReduced()) {
    el.removeAttribute('data-v3-pending');
    return () => {};
  }
  arm?.();
  el.removeAttribute('data-v3-pending');
  const t = (trigger ?? el) as HTMLElement;
  const startPct = parseFloat(start.split(' ')[1] ?? '90') / 100 || 0.9;
  if (t.getBoundingClientRect().top < window.innerHeight * startPct) {
    play();
    return () => {};
  }
  const st = ScrollTrigger.create({ trigger: t, start, once: true, onEnter: play });
  return () => st.kill();
}
