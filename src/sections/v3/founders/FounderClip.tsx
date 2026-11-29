'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { prefersReduced } from '../system';

/* One clip plays at a time: every clip reports how much of it is on screen, and the most visible one (at
   least half in view) plays; the rest pause on their current frame. Nothing plays in a hidden tab or
   under reduced motion. Module state, so the cards need no shared parent. */
const seen = new Map<HTMLVideoElement, number>();
let current: HTMLVideoElement | null = null;

function pick() {
  let best: HTMLVideoElement | null = null;
  if (!document.hidden && !prefersReduced()) {
    let top = 0.5;
    for (const [v, r] of seen) {
      if (r > top || (r === top && v === current)) {
        best = v;
        top = r;
      }
    }
    // keep the playing one while it's still the most visible (no flip-flop on ties)
    if (current && best && current !== best && (seen.get(current) ?? 0) >= top) best = current;
  }
  if (current && current !== best) current.pause();
  current = best;
  if (best && best.paused) {
    best.muted = true;
    best.play().catch(() => {});
  }
}

let listening = false;
function listen() {
  if (listening) return;
  listening = true;
  document.addEventListener('visibilitychange', pick);
}

export type FounderClipProps = {
  src: string;
  poster: { src: string; alt: string; position: string };
  sizes: string;
};

/**
 * A founder's card media: the still (next/image), and over it a muted loop that plays while the card is
 * the most visible clip on screen. The video downloads only when it first plays (preload none) and fades
 * in once it has a frame; paused, it holds its frame as the still.
 */
export function FounderClip({ src, poster, sizes }: FounderClipProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    listen();
    seen.set(v, 0);
    const io = new IntersectionObserver(
      ([e]) => {
        seen.set(v, e.isIntersecting ? e.intersectionRatio : 0);
        pick();
      },
      { threshold: [0, 0.25, 0.5, 0.6, 0.75, 0.9, 1] },
    );
    io.observe(v);
    return () => {
      io.disconnect();
      seen.delete(v);
      if (current === v) {
        v.pause();
        current = null;
      }
      pick();
    };
  }, []);

  return (
    <>
      <Image
        src={poster.src}
        alt={poster.alt}
        fill
        sizes={sizes}
        style={{ objectPosition: poster.position }}
      />
      <video
        ref={ref}
        className="v3-fdr-clip"
        data-on={on ? '' : undefined}
        src={src}
        muted
        loop
        playsInline
        preload="none"
        disablePictureInPicture
        aria-hidden="true"
        tabIndex={-1}
        style={{ objectPosition: poster.position }}
        onPlaying={() => setOn(true)}
      />
    </>
  );
}
