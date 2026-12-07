'use client';

import * as React from 'react';
import { Button, Container, Section } from '@kishanscaler/ssx-ui';
import { DownloadSimple } from '@phosphor-icons/react';

import type { AdmissionFeesContent } from '@/content/admission';
import { admissionsV4 } from '@/content/admissions';
import { Header } from '@/sections/deck/DeckSections';
import '@/sections/admissions/admissions-v4.css';
import './admission.css';

/**
 * "Important dates and fees" (2026-11-13, the user's asks: the main page's table, every intake, light
 * only). The page's section header at the left; at the right the main page's "Programme fee" card
 * (AdmissionsV4's fee table: the same intakes, markup and classes, admissions-v4.css), in its light
 * colours: the open intake on the brand tint with its bar and an "Open now" pill, the closed ones struck,
 * worked out from today after hydration as on the main page. Under it a small line with the brochure as
 * a tertiary link. Phones: the header over the table.
 */
/** `id` (the UG admission page: `dates`), and the content's optional `intakes`, `fine`, `cardTitle` and
 *  `brochure.placement` (`'header'`: the brochure as a link under the header, not a line under the
 *  card): another page's table; each defaults to this page's. */
export function AdmissionFees({ content: c, id = 'fees' }: { content: AdmissionFeesContent; id?: string }) {
  const intakes = c.intakes ?? admissionsV4.intakes;
  const fine = c.fine ?? admissionsV4.fine;
  const brochureUnderHeader = c.brochure.placement === 'header';
  // `showFee: false` (the UG page): no course fee column, the table is intake and date only
  const showFee = c.showFee ?? true;
  // today's intake: the first whose last date is still to come (before hydration, none is marked)
  const [today, setToday] = React.useState<number | null>(null);
  React.useEffect(() => setToday(Date.now()), []);
  const nowIdx =
    today === null ? -1 : intakes.findIndex((x) => new Date(`${x.by}T23:59:59+05:30`).getTime() >= today);

  return (
    <Section id={id} density="roomy" aria-labelledby={`${id}-title`} className="adm-fees">
      <Container>
        <div className="adm-fees-grid" data-layout={c.layout}>
          {brochureUnderHeader ? (
            <div className="adm-fees-aside">
              <Header id={id} eyebrow={c.eyebrow} title={c.title} sub={c.sub} />
              <a className="adm-fees-aside-link" href={c.brochure.cta.href}>
                {c.brochure.cta.label}
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          ) : (
            <Header id={id} eyebrow={c.eyebrow} title={c.title} sub={c.sub} />
          )}
          <div className="adm-fees-col">
            <div className="ad4-card ad4-fees adm-fees-card">
              <div className="ad4-card-h">
                <h3>{c.cardTitle ?? 'Programme fee'}</h3>
                {nowIdx >= 0 ? (
                  <span className="ad4-live">
                    <span className="ad4-dot" aria-hidden="true" />
                    {intakes[nowIdx].name} open
                  </span>
                ) : null}
              </div>
              <div
                className="ad4-table"
                role="table"
                aria-label={showFee ? 'Intakes and fees' : 'Intakes'}
                data-cols={showFee ? undefined : 2}
              >
                <div className="ad4-tr ad4-th" role="row">
                  <span role="columnheader">Intake</span>
                  <span role="columnheader">Apply by</span>
                  {showFee ? <span role="columnheader">Course fee</span> : null}
                </div>
                {intakes.map((x, i) => {
                  const past = nowIdx >= 0 && i < nowIdx;
                  const now = i === nowIdx;
                  return (
                    <div key={x.name} className="ad4-tr" role="row" data-past={past || undefined} data-now={now || undefined}>
                      <span role="cell">
                        {x.name}
                        {now ? <em className="adm-fees-pill">Open now</em> : null}
                      </span>
                      <span role="cell">
                        <time dateTime={x.by}>{x.byLabel}</time>
                        {past && !showFee ? <small>Closed</small> : null}
                      </span>
                      {showFee ? (
                        <span role="cell">
                          <span className="ad4-fee">{x.fee}</span>
                          {past ? <small>Closed</small> : null}
                        </span>
                      ) : null}
                    </div>
                  );
                })}
              </div>
              {c.footnote ? <p className="ad4-fine">{c.footnote}</p> : null}
              <p className="ad4-fine">{fine}</p>
            </div>
            {/* the fee structure (the UG page): a second card in the intake table's style, year by year,
                the total last, its notes under it */}
            {c.feeStructure ? (
              <div className="ad4-card ad4-fees adm-fees-card adm-fees-structure">
                <div className="ad4-card-h">
                  <h3>{c.feeStructure.title}</h3>
                </div>
                <div className="adm-fees-structure-body">
                <div className="ad4-table" role="table" aria-label={c.feeStructure.title} data-cols={2}>
                  <div className="ad4-tr ad4-th" role="row">
                    {c.feeStructure.head.map((h) => (
                      <span key={h} role="columnheader">
                        {h}
                      </span>
                    ))}
                  </div>
                  {c.feeStructure.rows.map((r) => (
                    <div key={r.label} className="ad4-tr" role="row" data-total={r.total || undefined}>
                      <span role="cell">{r.label}</span>
                      <span role="cell">
                        <span className="ad4-fee">{r.value}</span>
                      </span>
                    </div>
                  ))}
                </div>
                {c.feeStructure.notes?.length ? (
                  <div className="adm-fees-notes">
                    <span className="ad4-live">Notes</span>
                    <ul>
                      {c.feeStructure.notes.map((n) => (
                        <li key={n.label} className="ad4-fine">
                          {n.label}: {n.text}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                </div>
              </div>
            ) : null}
            {/* the detailed fee structure: a small line under the table, the brochure as a tertiary link */}
            {brochureUnderHeader ? null : (
            <p className="adm-fees-more">
              {c.brochure.lead}{' '}
              <Button asChild size="sm" variant="tertiary" className="adm-fees-link">
                <a href={c.brochure.cta.href}>
                  {c.brochure.cta.label}
                  <DownloadSimple weight="bold" aria-hidden="true" />
                </a>
              </Button>
            </p>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}
