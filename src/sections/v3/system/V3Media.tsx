import Image, { type StaticImageData } from 'next/image';

export type V3MediaProps = {
  src: string | StaticImageData;
  alt: string;
  /** '4/5', '16/9', 1.5 … (default '3/2'), or 'parent' to fill a positioned parent. */
  ratio?: string | number | 'parent';
  sizes?: string;
  priority?: boolean;
  position?: string;
  quality?: number;
  className?: string;
  /** A Meta caption under the frame. */
  caption?: string;
  /** @deprecated ignored (no clip reveal) */
  reveal?: boolean;
  /** @deprecated ignored (no parallax) */
  parallax?: boolean | number;
  /** @deprecated ignored (no custom cursor) */
  cursor?: string;
};

/** @deprecated Use V3Card's media. A plain framed photo (8px corners), kept for old sections. */
export function V3Media({
  src,
  alt,
  ratio = '3/2',
  sizes = '(min-width: 1056px) 50vw, 100vw',
  priority,
  position,
  quality,
  className,
  caption,
}: V3MediaProps) {
  const box = ratio === 'parent' ? undefined : { aspectRatio: String(ratio).replace('/', ' / ') };
  return (
    <figure
      className={['v3-media', className].filter(Boolean).join(' ')}
      data-fit={ratio === 'parent' ? 'parent' : undefined}
    >
      <div className="v3-media-clip" style={box}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          quality={quality}
          priority={priority}
          className="v3-media-img"
          style={position ? { objectPosition: position } : undefined}
        />
      </div>
      {caption ? <figcaption className="v3-media-caption v3-meta">{caption}</figcaption> : null}
    </figure>
  );
}
