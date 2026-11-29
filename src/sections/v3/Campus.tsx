import { v3Campus as c } from '@/content/v3/campus';
import { V3Card, V3Carousel, V3CarouselControls, V3Section } from './system';
import './campus.css';

/**
 * Campus life: the header, then one wide row of 4:3 photos (larger: the row is all photos), each with a
 * short caption under it (the caption is the card's title for screen readers and shown in Meta).
 */
export function Campus() {
  return (
    <V3Section
      id={c.id}
      eyebrow={c.eyebrow}
      title={c.title}
      lead={c.lead}
      controls={<V3CarouselControls for="campus-row" />}
      className="v3-camp"
    >
      <V3Carousel id="campus-row" label={c.rowLabel} variant="wide">
        {c.photos.map((p) => (
          <V3Card
            key={p.image.src}
            image={p.image}
            ratio="4/3"
            titleAs="p"
            title={<span className="v3-sr">{p.caption}</span>}
            meta={<span aria-hidden="true">{p.caption}</span>}
          />
        ))}
      </V3Carousel>
    </V3Section>
  );
}
