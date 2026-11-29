'use client';

import Image from 'next/image';
import { useRef, useState, type ReactNode } from 'react';
import { prefersReduced, useIsoLayoutEffect } from '../system';

type Film = {
  src: string;
  width: number;
  height: number;
  poster: { src: string; position: string };
};

/**
 * The hero's film, edge to edge: the poster paints first, the film fades in over it once it plays
 * (muted, looping, inline), and it plays only while on screen. One small pause/play button at the
 * right of the copy; `band` runs along the frame's bottom edge under both. Reduced motion: the poster,
 * still, with the button reading Play.
 */
export function HeroFilm({ film, band, children }: { film: Film; band?: ReactNode; children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

  useIsoLayoutEffect(() => {
    const el = stage.current;
    const v = video.current;
    if (!el || !v) return;
    if (prefersReduced()) userPaused.current = true;
    const onPlay = () => {
      setPlaying(true);
      setStarted(true);
    };
    const onPause = () => setPlaying(false);
    v.addEventListener('playing', onPlay);
    v.addEventListener('pause', onPause);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !userPaused.current) v.play().catch(() => {});
        else if (!e.isIntersecting) v.pause();
      },
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      v.removeEventListener('playing', onPlay);
      v.removeEventListener('pause', onPause);
    };
  }, []);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  return (
    <div ref={stage} className="v3-hero-stage">
      <div className="v3-hero-media" data-started={started ? '' : undefined} aria-hidden="true">
        <Image
          src={film.poster.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className="v3-hero-poster"
          style={{ objectPosition: film.poster.position }}
        />
        <video
          ref={video}
          className="v3-hero-video"
          src={film.src}
          width={film.width}
          height={film.height}
          muted
          loop
          playsInline
          preload="auto"
          tabIndex={-1}
        />
      </div>
      <div className="v3-hero-scrim" aria-hidden="true" />
      <div className="v3-container v3-hero-in">
        <div className="v3-hero-row">
          {children}
          <button
            type="button"
            className="v3-hero-toggle"
            onClick={toggle}
            aria-label={playing ? 'Pause the film' : 'Play the film'}
          >
            {playing ? (
              <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
                <rect x="3.5" y="2.5" width="3" height="11" rx="0.5" />
                <rect x="9.5" y="2.5" width="3" height="11" rx="0.5" />
              </svg>
            ) : (
              <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
                <path d="M4.5 2.5v11l9-5.5z" />
              </svg>
            )}
          </button>
        </div>
        {band}
      </div>
    </div>
  );
}
