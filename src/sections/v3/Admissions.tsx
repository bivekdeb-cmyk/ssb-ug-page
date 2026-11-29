import { v3Admissions as c } from '@/content/v3';
import { V3Button, V3Section } from './system';
import './admissions.css';

const two = (n: number) => String(n).padStart(2, '0');

/**
 * Admissions (forest band). Two columns: eligibility at the left, the five steps as a numbered list at
 * the right. Under both, the actions (`#waitlist`, where every "Join the early waitlist" lands).
 */
export function Admissions() {
  return (
    <V3Section id={c.id} tone="forest" eyebrow={c.eyebrow} title={c.title} className="v3-adm">
      <div className="v3-adm-grid">
        <div className="v3-adm-col">
          <h3 className="v3-eyebrow">{c.eligibility.label}</h3>
          <ul className="v3-adm-list">
            {c.eligibility.items.map((it) => (
              <li key={it.title} className="v3-adm-item">
                <h4 className="v3-card-title">{it.title}</h4>
                <p className="v3-body">{it.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="v3-adm-col">
          <h3 className="v3-eyebrow">{c.process.label}</h3>
          <ol className="v3-adm-list">
            {c.process.steps.map((s, i) => (
              <li key={s.title} className="v3-adm-item v3-adm-step">
                <span className="v3-figure v3-adm-no" aria-hidden="true">
                  {two(i + 1)}
                </span>
                <div>
                  <h4 className="v3-card-title">
                    <span className="v3-sr">Step {i + 1}: </span>
                    {s.title}
                  </h4>
                  <p className="v3-body">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div id={c.ctasId} className="v3-adm-ctas">
        <V3Button href={c.apply.href}>{c.apply.label}</V3Button>
        <V3Button href={c.brochure.href} variant="secondary">
          {c.brochure.label}
        </V3Button>
        <V3Button href={c.feesLink.href} variant="link">
          {c.feesLink.label}
        </V3Button>
      </div>
    </V3Section>
  );
}
