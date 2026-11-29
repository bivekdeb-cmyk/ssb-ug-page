import { v3Faq as c } from '@/content/v3';
import { V3Section } from './system';
import './faq.css';

/**
 * FAQ. Every answer visible: one row per question on a hairline, the question at the left and the
 * answer at the right on desktop, stacked on phones. Nothing opens or closes.
 */
export function Faq() {
  return (
    <V3Section id={c.id} eyebrow={c.eyebrow} title={c.title} className="v3-faq">
      <dl className="v3-faq-list">
        {c.items.map((q) => (
          <div key={q.question} className="v3-faq-row">
            <dt className="v3-card-title">{q.question}</dt>
            <dd className="v3-body">{q.answer}</dd>
          </div>
        ))}
      </dl>
    </V3Section>
  );
}
