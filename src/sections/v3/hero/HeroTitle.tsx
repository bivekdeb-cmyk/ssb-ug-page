'use client';

import { useState } from 'react';
import { useIsoLayoutEffect } from '../system';

/**
 * The hero's h1 (Display). `?hero=1|2|3` picks one of the PDF's three headline options. The server
 * renders option 1; another option swaps in before the first paint after hydration.
 */
export function HeroTitle({ id, titles }: { id: string; titles: readonly string[] }) {
  const [index, setIndex] = useState(0);
  useIsoLayoutEffect(() => {
    const n = Number(new URLSearchParams(window.location.search).get('hero'));
    if (Number.isInteger(n) && n >= 1 && n <= titles.length) setIndex(n - 1);
  }, [titles.length]);
  return (
    <h1 id={id} className="v3-display v3-hero-title">
      {titles[index]}
    </h1>
  );
}
