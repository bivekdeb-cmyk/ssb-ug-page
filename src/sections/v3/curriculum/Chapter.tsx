import type { ReactNode } from 'react';
import { V3Head, V3Reveal } from '../system';

export type ChapterProps = {
  /** The chapter's anchor (the chapter nav links here). */
  id: string;
  eyebrow: string;
  title: string;
  /** The PDF's subhead, where the pillar has one. */
  lead?: string;
  /** The chip strip, set as one dot-separated Meta line under the title (and lead). */
  chips?: readonly string[];
  /** The first row's arrows, at the right of the head (hidden on phones and when the row fits). */
  controls?: ReactNode;
  /** The chapter's rows (`Row`s). */
  children: ReactNode;
};

/**
 * One curriculum chapter: the head (Eyebrow → h3 → the subhead → the chips line, the first row's arrows
 * at the right, bottom-aligned) fading up once, then its rows, each fading up on its own.
 */
export function Chapter({ id, eyebrow, title, lead, chips, controls, children }: ChapterProps) {
  return (
    <section id={id} className="v3-cur-ch" aria-labelledby={`${id}-title`} tabIndex={-1}>
      <V3Reveal className="v3-cur-ch-head">
        <div className="v3-cur-ch-text">
          <V3Head
            eyebrow={eyebrow}
            title={title}
            lead={lead}
            size="sub"
            titleId={`${id}-title`}
            reveal={false}
            flush
          />
          {chips?.length ? <p className="v3-meta v3-cur-chips">{chips.join(' · ')}</p> : null}
        </div>
        {controls ? <div className="v3-cur-ctl">{controls}</div> : null}
      </V3Reveal>
      {children}
    </section>
  );
}

export type RowProps = {
  /** The row's own title from the PDF ("Built by Scaler students"), as an Eyebrow over it. */
  label?: string;
  /** The row's arrows, at the right of its label. */
  controls?: ReactNode;
  className?: string;
  children: ReactNode;
};

/** One left-right row in a chapter (with its PDF title, if it has one): one block, one fade-up. */
export function Row({ label, controls, className, children }: RowProps) {
  return (
    <V3Reveal className={['v3-cur-row', className].filter(Boolean).join(' ')}>
      {label ? (
        <V3Head eyebrow={label} controls={controls} reveal={false} className="v3-cur-row-head" />
      ) : null}
      {children}
    </V3Reveal>
  );
}
