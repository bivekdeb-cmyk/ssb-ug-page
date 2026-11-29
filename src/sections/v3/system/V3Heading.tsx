export type V3HeadingProps = {
  as: 'h1' | 'h2' | 'h3' | 'h4' | 'p';
  /** "Lead|Tail": the tail renders in the muted ink. */
  text: string;
  /** hero → .v3-display, h2 → .v3-title (default), h3 → .v3-subtitle */
  size?: 'hero' | 'h2' | 'h3';
  tailBreak?: boolean;
  id?: string;
  className?: string;
  /** @deprecated ignored */
  delay?: number;
  /** @deprecated ignored */
  reveal?: boolean;
};

const ROLE = { hero: 'v3-display', h2: 'v3-title', h3: 'v3-subtitle' } as const;

/**
 * @deprecated Use V3Section's / V3Head's `title`. A static serif heading on the new roles (no line
 * reveal), kept so old sections render.
 */
export function V3Heading({ as: Tag, text, size = 'h2', tailBreak, id, className }: V3HeadingProps) {
  const [lead, ...rest] = text.split('|');
  const tail = rest.join('|').trim();
  return (
    <Tag id={id} className={['v3-heading', ROLE[size], className].filter(Boolean).join(' ')}>
      {lead.trim()}
      {tail ? (
        <>
          {tailBreak ? <br /> : ' '}
          <span className="v3-heading-tail">{tail}</span>
        </>
      ) : null}
    </Tag>
  );
}
