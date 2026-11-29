'use client';

import { useState } from 'react';
import { V3Card, V3Carousel, V3VideoDialog } from '../system';

type Session = {
  readonly name: string;
  readonly role: string;
  readonly line: string;
  readonly logo: {
    readonly name: string;
    readonly src: string;
    readonly width: number;
    readonly height: number;
  };
  readonly youtubeId: string;
  readonly thumb: { readonly src: string; readonly alt: string; readonly position: string };
};

/**
 * The sessions' row (wide: four 16:9 stills, larger): the still, then the speaker's company logo, name and
 * role; a click plays the talk in the page's one player (V3VideoDialog).
 */
export function SessionsRow({
  id,
  label,
  sessions,
}: {
  id: string;
  label: string;
  sessions: readonly Session[];
}) {
  const [cur, setCur] = useState<Session | null>(null);
  return (
    <>
      <V3Carousel id={id} label={label} variant="wide">
        {sessions.map((s) => (
          <V3Card
            key={s.youtubeId}
            image={s.thumb}
            ratio="16/9"
            logo={s.logo}
            title={s.name}
            body={s.line}
            playLabel={`Play ${s.name}’s session`}
            onPlay={() => setCur(s)}
          />
        ))}
      </V3Carousel>
      <V3VideoDialog
        open={!!cur}
        onClose={() => setCur(null)}
        label={cur ? `${cur.name}’s session` : 'Session'}
        youtubeId={cur?.youtubeId}
        caption={cur ? `${cur.name} · ${cur.role}` : null}
      />
    </>
  );
}
