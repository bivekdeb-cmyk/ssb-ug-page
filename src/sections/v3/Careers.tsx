import { v3Careers as c } from '@/content/v3/careers';
import { V3Card, V3Figures, V3Head, V3Logos, V3Section } from './system';
import './careers.css';

/**
 * Careers (forest band): the header; then two columns, the founding cohort's story as a card at the left
 * and the six figures (figure, line, tag) at the right; under both, the recruiter network: its heading
 * (h3) and one slow logo row.
 */
export function Careers() {
  const k = c.cohort;
  return (
    <V3Section id={c.id} tone="forest" eyebrow={c.eyebrow} title={c.title} lead={c.lead}>
      <div className="v3-crs-grid">
        <V3Card
          image={k.image}
          title={k.title}
          body={k.body}
          meta={k.meta}
          sizes="(min-width: 1056px) 640px, 100vw"
        />
        <V3Figures items={c.figures} label="Career outcomes" />
      </div>
      <div className="v3-crs-rec">
        <V3Head size="sub" title={c.recruiters.title} lead={c.recruiters.lead} reveal={false} flush />
        <V3Logos logos={c.recruiters.logos} label="Recruiters" duration={60} />
      </div>
    </V3Section>
  );
}
