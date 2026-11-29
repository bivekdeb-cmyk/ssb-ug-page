import { v3Faculty } from '@/content/v3/faculty';
import { v3Mentors } from '@/content/v3/mentors';
import { V3Card, V3Carousel, V3CarouselControls, V3Head, V3Reveal, V3Section } from './system';
import './faculty.css';

/* a portrait card is ~23vw desktop, 31vw tablet, 77vw phone, its photo drawn 1.2× (faculty.css) */
const SIZES = '(min-width: 1056px) 28vw, (min-width: 672px) 37vw, 92vw';

/**
 * Faculty & mentors: the section header, then two people rows, each under its own eyebrow with its
 * arrows: the mentors and investors (14), then the faculty (33). Large portrait cards, about four to a
 * screen: the company's logo (V1's), the name, the role. The rows line up (the carousel's subgrid).
 */
export function Faculty() {
  const f = v3Faculty;
  const m = v3Mentors;
  return (
    <V3Section id={f.id} eyebrow={f.eyebrow} title={f.title} lead={f.lead} className="v3-fac">
      <V3Head eyebrow={m.rowLabel} controls={<V3CarouselControls for="mentors-row" />} reveal={false} />
      <V3Carousel id="mentors-row" label={m.rowLabel} variant="people">
        {m.people.map((p) => (
          <V3Card
            key={p.name}
            image={p.image}
            ratio="4/5"
            logo={p.logo}
            title={p.name}
            body={p.role}
            sizes={SIZES}
          />
        ))}
      </V3Carousel>

      <V3Reveal className="v3-fac-block">
        <V3Head eyebrow={f.rowLabel} controls={<V3CarouselControls for="faculty-row" />} reveal={false} />
        <V3Carousel id="faculty-row" label={f.rowLabel} variant="people">
          {f.people.map((p) => (
            <V3Card
              key={p.name}
              image={p.image}
              ratio="4/5"
              logo={p.logo}
              title={p.name}
              body={p.role}
              sizes={SIZES}
            />
          ))}
        </V3Carousel>
      </V3Reveal>
    </V3Section>
  );
}
