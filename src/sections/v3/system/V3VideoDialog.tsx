'use client';

import { useEffect, useRef, type ReactNode } from 'react';

export type V3VideoDialogProps = {
  /** Open while there is something to play. */
  open: boolean;
  /** Called when it closes (Esc, Close, a click outside). */
  onClose: () => void;
  /** The dialog's accessible name, e.g. the speaker's name. */
  label: string;
  /** An MP4 to play with sound… */
  src?: string;
  /** …or a YouTube video id (PLACEHOLDER ids are fine: the frame just shows YouTube's error). */
  youtubeId?: string;
  /** The video's poster while it loads (MP4 only). */
  poster?: string;
  /** landscape 16:9 (default) or portrait 9:16 (reels). */
  shape?: 'landscape' | 'portrait';
  /** A line at the top left (a name · a role). */
  caption?: ReactNode;
};

/**
 * The page's one player: a native modal <dialog> on a near-black scrim, the video centred and playing
 * with sound. Esc, Close or a click on the scrim close it; focus moves in and returns. The player mounts
 * only while open. A 150ms fade (none under reduced motion).
 */
export function V3VideoDialog({
  open,
  onClose,
  label,
  src,
  youtubeId,
  poster,
  shape = 'landscape',
  caption,
}: V3VideoDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    else if (!open && d.open) d.close();
  }, [open]);

  // every way out (Esc, Close, the scrim) calls onClose; the parent sets open=false and the effect closes
  const close = () => {
    ref.current?.close();
    onClose();
  };

  return (
    <dialog
      ref={ref}
      className="v3-vd"
      data-shape={shape}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="v3-vd-box">
        <div className="v3-vd-top">
          <p className="v3-meta">{caption}</p>
          <button type="button" className="v3-vd-close" onClick={close}>
            <span className="v3-eyebrow" style={{ color: 'inherit' }}>
              Close
            </span>
            <span className="v3-x" aria-hidden="true" />
          </button>
        </div>
        <div className="v3-vd-frame">
          {open && youtubeId ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1`}
              title={label}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : null}
          {open && !youtubeId && src ? (
            <video src={src} poster={poster} controls autoPlay playsInline preload="auto" />
          ) : null}
        </div>
      </div>
    </dialog>
  );
}
