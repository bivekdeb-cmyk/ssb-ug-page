import Image from 'next/image';
import type { CSSProperties, ReactNode } from 'react';

export type V3CardImage = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  /** object-position, e.g. '50% 30%' */
  position?: string;
};

export type V3CardLogo = { src: string; width: number; height: number; name: string };

export type V3CardProps = {
  /** The photo (V3Image from content works as-is). null/undefined: the `tile`, else no media. */
  image?: V3CardImage | null;
  /** Custom media (a mockup, a video) in place of the image. Still framed and ratio'd. */
  media?: ReactNode;
  /** With no image: a forest tile showing this name in serif. Omit for a text-only card. */
  tile?: string;
  /**
   * A company/school/venture mark, shown small above the card's text (monochrome off-white, one height,
   * optically balanced by aspect ratio). Use it instead of writing the name where a logo file exists;
   * `name` is its alt text. `width`/`height` = the file's intrinsic size. Transparent files only.
   */
  logo?: V3CardLogo | null;
  /**
   * Where the logo sits: `top` (default), its own row above the text, for rows where every card has one
   * (people); `eyebrow`, at the start of the eyebrow line (before the tag, a dot between), for rows where
   * only some cards have one, so the others don't carry an empty row.
   */
  logoAt?: 'top' | 'eyebrow';
  /** 4/5 people · 4/3 stories & places (default) · 16/9 videos · 9/16 reels · 1/1 · 3/2 */
  ratio?: '4/5' | '4/3' | '16/9' | '9/16' | '1/1' | '3/2';
  eyebrow?: ReactNode;
  title: ReactNode;
  body?: ReactNode;
  meta?: ReactNode;
  /** The title's element (default h3). */
  titleAs?: 'h3' | 'h4' | 'p';
  /** The whole card links here (through its title). */
  href?: string;
  external?: boolean;
  /** The media becomes a play button (client parents only). Pair with V3VideoDialog. */
  onPlay?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  /** The play button's accessible name (default "Play: <title>" when the title is a string). */
  playLabel?: string;
  /** next/image sizes (default: a carousel card). */
  sizes?: string;
  priority?: boolean;
  className?: string;
};

export function V3PlayIcon() {
  return (
    <span className="v3-play" aria-hidden="true">
      <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor">
        <path d="M4 2.5v11l9.5-5.5z" />
      </svg>
    </span>
  );
}

/** Optical balance: squarish marks a little taller, long wordmarks a little shorter (as V3Logos). */
const logoFactor = (w: number, h: number) => {
  const r = w / Math.max(1, h);
  return Math.min(1.3, Math.max(0.8, Math.sqrt(4 / r))).toFixed(3);
};

function LogoImg({ logo }: { logo: V3CardLogo }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- a small static mark (PNG/SVG), sized by CSS
    <img
      className="v3-card-logo-img"
      src={logo.src}
      alt={logo.name}
      width={logo.width}
      height={logo.height}
      loading="lazy"
      decoding="async"
      draggable={false}
      style={{ '--v3-logo-f': logoFactor(logo.width, logo.height) } as CSSProperties}
    />
  );
}

/**
 * The page's one card: media on top (8px radius), then Logo → Eyebrow → Card title → Body → Meta, 16px
 * under it. In a V3Carousel the rows line up across the cards (CSS subgrid). No border, shadow or panel
 * behind the text; text never sits beside or over the media.
 */
export function V3Card({
  image,
  media,
  tile,
  logo,
  logoAt = 'top',
  ratio = '4/3',
  eyebrow,
  title,
  body,
  meta,
  titleAs: T = 'h3',
  href,
  external,
  onPlay,
  playLabel,
  sizes = '(min-width: 1056px) 30vw, (min-width: 672px) 45vw, 85vw',
  priority,
  className,
}: V3CardProps) {
  const style = { '--v3-card-ratio': ratio.replace('/', ' / ') } as CSSProperties;
  const fill = image ? (
    <Image
      src={image.src}
      alt={onPlay ? '' : image.alt}
      fill
      sizes={sizes}
      priority={priority}
      style={image.position ? { objectPosition: image.position } : undefined}
    />
  ) : (
    media
  );
  const hasMedia = Boolean(image || media || tile);
  const tileEl = !image && !media && tile ? <span className="v3-card-tile-name">{tile}</span> : null;
  const mediaCls = ['v3-card-media', tileEl ? 'v3-card-tile' : ''].filter(Boolean).join(' ');

  let mediaEl: ReactNode = null;
  if (hasMedia) {
    mediaEl = onPlay ? (
      <button
        type="button"
        className={mediaCls}
        style={style}
        onClick={onPlay}
        aria-label={playLabel ?? (typeof title === 'string' ? `Play: ${title}` : 'Play the video')}
      >
        {fill}
        {tileEl}
        <V3PlayIcon />
      </button>
    ) : (
      <div className={mediaCls} style={style} aria-hidden={tileEl ? true : undefined}>
        {fill}
        {tileEl}
      </div>
    );
  }

  return (
    <article className={['v3-card', className].filter(Boolean).join(' ')}>
      {mediaEl}
      {logo && logoAt === 'top' ? (
        <p className="v3-card-logo">
          <LogoImg logo={logo} />
        </p>
      ) : null}
      {logo && logoAt === 'eyebrow' ? (
        <p className="v3-eyebrow v3-card-eyebrow-logo">
          <LogoImg logo={logo} />
          {eyebrow ? (
            <>
              <span aria-hidden="true">·</span>
              <span>{eyebrow}</span>
            </>
          ) : null}
        </p>
      ) : eyebrow ? (
        <p className="v3-eyebrow">{eyebrow}</p>
      ) : null}
      <T className="v3-card-title">
        {href ? (
          <a
            href={href}
            className="v3-card-link"
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
          >
            {title}
          </a>
        ) : (
          title
        )}
      </T>
      {body ? <p className="v3-body">{body}</p> : null}
      {meta ? <p className="v3-meta">{meta}</p> : null}
    </article>
  );
}
