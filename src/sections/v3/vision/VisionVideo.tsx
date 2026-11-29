'use client';

import Image from 'next/image';
import { useState, type CSSProperties } from 'react';
import { V3PlayIcon, V3VideoDialog, type V3CardImage } from '../system';

/**
 * The launch film as one 16:9 frame: the poster and the play mark (the card's media classes). A click
 * opens the page's one player with sound.
 */
export function VisionVideo({
  youtubeId,
  title,
  poster,
}: {
  youtubeId: string;
  title: string;
  poster: V3CardImage;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        className="v3-card-media v3-vis-frame"
        style={{ '--v3-card-ratio': '16 / 9' } as CSSProperties}
        onClick={() => setOpen(true)}
        aria-label={`Play: ${title}`}
      >
        <Image
          src={poster.src}
          alt=""
          fill
          sizes="(min-width: 1056px) 960px, 100vw"
          style={poster.position ? { objectPosition: poster.position } : undefined}
        />
        <V3PlayIcon />
      </button>
      <V3VideoDialog open={open} onClose={() => setOpen(false)} label={title} youtubeId={youtubeId} />
    </>
  );
}
