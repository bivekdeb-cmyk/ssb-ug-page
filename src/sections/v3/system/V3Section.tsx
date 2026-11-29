import type { ReactNode } from 'react';
import { V3Reveal } from './V3Reveal';

export type V3Tone = 'ground' | 'forest' | 'paper' | 'paper-2';

export type V3HeadProps = {
  /** Small caps in mint, above the title. */
  eyebrow?: ReactNode;
  /** The headline. With `size="title"` one per section. */
  title?: ReactNode;
  /** One line under the title (max ~60ch). */
  lead?: ReactNode;
  /** Right of the header, bottom-aligned with the lead: `<V3CarouselControls for="…" />`. Hidden on phones. */
  controls?: ReactNode;
  /** title (section headline, h2, serif 44/28) · sub (chapter, h3, serif 32/24). Eyebrow-only heads size themselves. */
  size?: 'title' | 'sub';
  /** The title's element (default h2 for title, h3 for sub). */
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p';
  /** The title's id (V3Section passes `${id}-title`). */
  titleId?: string;
  /** No space under the head (the caller spaces it). */
  flush?: boolean;
  /** Fade up on entrance (default true). */
  reveal?: boolean;
  className?: string;
};

/** The header pattern: Eyebrow → Title → Lead at the left, controls at the right. */
export function V3Head({
  eyebrow,
  title,
  lead,
  controls,
  size = 'title',
  as,
  titleId,
  flush,
  reveal = true,
  className,
}: V3HeadProps) {
  const H = as ?? (size === 'sub' ? 'h3' : 'h2');
  const kind = title ? size : 'label';
  const body = (
    <>
      <div className="v3-head-text">
        {eyebrow ? <p className="v3-eyebrow">{eyebrow}</p> : null}
        {title ? (
          <H id={titleId} className={size === 'sub' ? 'v3-subtitle' : 'v3-title'}>
            {title}
          </H>
        ) : null}
        {lead ? <p className="v3-lead">{lead}</p> : null}
      </div>
      {controls ? <div className="v3-head-controls">{controls}</div> : null}
    </>
  );
  const cls = ['v3-head', `v3-head--${kind}`, flush ? 'v3-head--flush' : '', className]
    .filter(Boolean)
    .join(' ');
  return reveal ? (
    <V3Reveal as="header" className={cls}>
      {body}
    </V3Reveal>
  ) : (
    <header className={cls}>{body}</header>
  );
}

export type V3SectionProps = {
  /** The anchor id (V3_ID). The title gets `${id}-title` and labels the section. */
  id: string;
  eyebrow?: ReactNode;
  title?: ReactNode;
  lead?: ReactNode;
  /** Right of the header (the carousel's arrows). */
  controls?: ReactNode;
  /** ground (default) or forest. Forest only for Careers and Admissions. */
  tone?: V3Tone;
  /** forest as a soft rounded panel inside the container (default: a full-width band). */
  panel?: boolean;
  /** Vertical padding: 96/64 (default), compact 64/48, top, bottom or none. */
  pad?: 'default' | 'compact' | 'top' | 'bottom' | 'none';
  /** Wrap in the 1320px container (default). false: full bleed, children own their layout. */
  contained?: boolean;
  /** Fade the header and the content block up on entrance (default true). */
  reveal?: boolean;
  as?: 'section' | 'footer' | 'div';
  className?: string;
  children?: ReactNode;
  /** @deprecated ignored (no label rows) */
  label?: string;
  /** @deprecated ignored */
  index?: string;
  /** @deprecated ignored */
  aside?: ReactNode;
  /** @deprecated ignored */
  rule?: boolean;
  /** aria-labelledby, when the title isn't passed as a prop. */
  labelledBy?: string;
};

/**
 * Every /v3 section: padding, container, the header (Eyebrow → Title → Lead + controls) and the content
 * block 40/32px below it. Server component.
 */
export function V3Section({
  id,
  eyebrow,
  title,
  lead,
  controls,
  tone = 'ground',
  panel,
  pad = 'default',
  contained = true,
  reveal = true,
  as: Tag = 'section',
  className,
  children,
  labelledBy,
}: V3SectionProps) {
  const forest = tone === 'forest';
  const titleId = title ? `${id}-title` : undefined;
  const head =
    eyebrow || title || lead || controls ? (
      <V3Head
        eyebrow={eyebrow}
        title={title}
        lead={lead}
        controls={controls}
        titleId={titleId}
        reveal={reveal}
      />
    ) : null;
  const content = reveal && children ? <V3Reveal className="v3-section-body">{children}</V3Reveal> : children;
  const inner = (
    <>
      {head}
      {content}
    </>
  );

  return (
    <Tag
      id={id}
      data-v3-section=""
      data-v3-tone={forest && !panel ? 'forest' : undefined}
      data-pad={pad}
      aria-labelledby={labelledBy ?? titleId}
      className={['v3-section', className].filter(Boolean).join(' ')}
    >
      {contained ? (
        <div className="v3-container">
          {forest && panel ? (
            <div className="v3-panel" data-v3-tone="forest">
              {inner}
            </div>
          ) : (
            inner
          )}
        </div>
      ) : (
        inner
      )}
    </Tag>
  );
}
