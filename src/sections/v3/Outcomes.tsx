import { v3Outcomes as c } from '@/content/v3/outcomes';
import { V3Card, V3Carousel, V3CarouselControls, V3Section } from './system';
import './outcomes.css';

/**
 * Proven outcomes: the header, the fourteen stories as cards on a wide row (4:3 photo, or the venture on
 * a forest tile; venture · school, the venture as its logo where there is one; the PDF's overlay, its
 * description), then the PDF's bottom line.
 */
export function Outcomes() {
  return (
    <V3Section
      id={c.id}
      eyebrow={c.eyebrow}
      title={c.title}
      lead={c.lead}
      controls={<V3CarouselControls for="outcomes-row" />}
    >
      <V3Carousel id="outcomes-row" label={c.rowLabel} variant="wide">
        {c.stories.map((s) => (
          <V3Card
            key={s.venture}
            image={s.image}
            tile={s.venture}
            logo={s.logo}
            logoAt="eyebrow"
            eyebrow={s.logo ? s.school : `${s.venture} · ${s.school}`}
            title={s.title}
            body={s.text}
          />
        ))}
      </V3Carousel>
      <p className="v3-lead v3-out-bottom">{c.bottomLine}</p>
    </V3Section>
  );
}
