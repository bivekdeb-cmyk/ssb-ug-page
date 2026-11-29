import { Logo } from '@kishanscaler/ssx-ui';
import { v3Footer as c } from '@/content/v3';
import { V3Button, V3Section } from './system';
import './footer.css';

/**
 * Footer (compact, on the ground). The mark and the school's name with the two actions at the right;
 * under a hairline, the campus address and the links in two columns; the legal line last.
 */
export function Footer() {
  return (
    <V3Section as="footer" id="footer" pad="compact" reveal={false} className="v3-foot">
      <div className="v3-foot-top">
        <p className="v3-foot-brand">
          <Logo brand="ssb" variant="monogram" tone="mono" size="md" decorative />
          <span className="v3-card-title">{c.name}</span>
        </p>
        <div className="v3-foot-ctas">
          <V3Button href={c.primaryCta.href}>{c.primaryCta.label}</V3Button>
          <V3Button href={c.secondaryCta.href} variant="secondary">
            {c.secondaryCta.label}
          </V3Button>
        </div>
      </div>

      <div className="v3-foot-mid">
        <div className="v3-foot-campus">
          <h2 className="v3-eyebrow">{c.campus.title}</h2>
          <address className="v3-body">
            {c.campus.address.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </address>
        </div>
        <nav className="v3-foot-nav" aria-label="Footer">
          {c.columns.map((col) => (
            <div key={col.title}>
              <h2 className="v3-eyebrow">{col.title}</h2>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="v3-body v3-foot-link">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <p className="v3-meta v3-foot-legal">{c.legal}</p>
    </V3Section>
  );
}
