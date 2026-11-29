'use client';

import { useEffect, useRef, useState } from 'react';
import { V3Card, V3Carousel, V3VideoDialog } from '../system';

type Reel = { readonly name: string; readonly line: string; readonly clip: string };

/**
 * The five reels on one card row. Each card's media is the clip's first frame (a muted, paused
 * `<video preload="metadata">`, loaded once the row comes near); until it arrives, the name on a forest
 * tile. A click opens the one player with the clip and its sound. Nothing plays on the row.
 */
export function StoryRow({ id, label, reels }: { id: string; label: string; reels: readonly Reel[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState<readonly boolean[]>(() => reels.map(() => false));
  const [cur, setCur] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: '600px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const r = cur === null ? null : reels[cur];

  return (
    <div ref={ref}>
      {/* 9:16 runs tall at the usual widths: five across on desktop (all in view, within one screen),
          the people width on tablets, 1.6 on phones (a reel and the next one's edge) */}
      <V3Carousel id={id} label={label} variant="people" perView={5} perViewPhone={1.6}>
        {reels.map((it, i) => (
          <V3Card
            key={it.name}
            ratio="9/16"
            title={it.name}
            body={it.line}
            onPlay={() => setCur(i)}
            playLabel={`Play ${it.name}’s story, with sound`}
            media={
              <>
                <span className="v3-st-tile" aria-hidden="true">
                  {it.name}
                </span>
                {near ? (
                  <video
                    className="v3-st-frame"
                    data-ready={ready[i] ? '' : undefined}
                    src={`${it.clip}#t=0.1`}
                    preload="metadata"
                    muted
                    playsInline
                    tabIndex={-1}
                    aria-hidden="true"
                    onLoadedData={() => setReady((s) => s.map((v, k) => (k === i ? true : v)))}
                  />
                ) : null}
              </>
            }
          />
        ))}
      </V3Carousel>
      <V3VideoDialog
        open={r !== null}
        onClose={() => setCur(null)}
        label={r ? `${r.name}’s story` : 'Student story'}
        src={r?.clip}
        shape="portrait"
        caption={r ? `${r.name} · ${r.line}` : null}
      />
    </div>
  );
}
