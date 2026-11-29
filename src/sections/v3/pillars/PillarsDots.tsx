'use client';

import * as React from 'react';
import { ScrollDots } from '@/sections/shared/ScrollDots';

/**
 * V1's carousel control (ScrollDots: a pill of dots between two round arrows, a dot a screenful) under
 * the pillars' row, for /v4, which uses V1's controls rather than /v3's header arrows. The row is
 * V3Carousel's track (found by `rowId`); its cards sit one level down (the list), so one card's travel is
 * measured here and handed over as `cardStep`. ScrollDots mounts once the track is found, so its own
 * effects see it.
 */
export function PillarsDots({ rowId, count, itemName }: { rowId: string; count: number; itemName: string }) {
  const scroller = React.useRef<HTMLElement | null>(null);
  const [step, setStep] = React.useState(0);

  React.useEffect(() => {
    const track = document.getElementById(rowId);
    if (!track) return;
    scroller.current = track;
    const list = track.firstElementChild as HTMLElement | null;
    const measure = () => {
      const first = list?.firstElementChild as HTMLElement | null;
      if (!list || !first) return;
      const gap = parseFloat(getComputedStyle(list).columnGap || '0') || 0;
      setStep(first.getBoundingClientRect().width + gap);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    return () => ro.disconnect();
  }, [rowId]);

  if (!step) return <div className="v3-pil-dots" aria-hidden="true" />;
  return (
    <div className="v3-pil-dots">
      <ScrollDots
        scroller={scroller}
        count={count}
        itemName={itemName}
        cardStep={step}
        fill="solid"
        tone="dark"
      />
    </div>
  );
}
