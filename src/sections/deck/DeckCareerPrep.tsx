'use client';

import * as React from 'react';
import { Container, Heading, Section, Text } from '@kishanscaler/ssx-ui';
import { CheckIcon } from '@phosphor-icons/react';

import { deckCareerPrep } from '@/content/deck';
import { useSectionEntrance } from '@/sections/faculty/useSectionEntrance';
import { ScrollDots } from '@/sections/shared/ScrollDots';
import { Title } from '@/sections/shared/Title';
import './deck-career.css';

/** One figure; with a `title` it is a card of its own (the UG pillars): title, line, figure, points. */
export type CareerPrepItem = { value: string; label: string; title?: string; line?: string; points?: string[] };
export type CareerPrepContent = { eyebrow: string; title: string; sub?: string; stats: CareerPrepItem[] };

/**
 * Career prep (the final page, 2026-10-28, the user's ask: back, crisp, no photos), above the 150-hour
 * AI curriculum: the header at the left (eyebrow, title, the three phases as its line), the four figures
 * 2 × 2 at the right, each in a card of the page's; one column on a phone.
 *
 * `content` with titled items (UG, 2026-11-27, the six pillars): the header across the top, then one
 * card per item, three to a row (two on a tablet), a sideways row with dots on a phone. Each card: its
 * number and title, its line, the figure in the brand green over its label, then its points.
 */
export function DeckCareerPrep({
  content = deckCareerPrep,
  id,
}: {
  content?: CareerPrepContent;
  /** The section's id (its heading's is derived from it); none by default. */
  id?: string;
} = {}) {
  const ref = React.useRef<HTMLElement>(null);
  const rowRef = React.useRef<HTMLUListElement>(null);
  const cards = content.stats.some((s) => s.title);
  useSectionEntrance(ref, { decks: [cards ? '.dcp-cards > li' : '.dcp-grid > *'] });
  const c = content;
  const titleId = id ? `${id}-title` : 'dcp-title';
  const head = (
    <div data-enter="header" className="dcp-head">
      <Heading as="p" size="eyebrow" className="text-content-brand" data-enter="eyebrow">
        {c.eyebrow}
      </Heading>
      <Heading as="h2" size="display" id={titleId} data-enter="headline">
        <Title text={c.title} />
      </Heading>
      {c.sub ? (
        <Text size="lg" tone="secondary" data-enter="sub">
          {c.sub}
        </Text>
      ) : null}
    </div>
  );

  if (cards) {
    return (
      <Section ref={ref} id={id} density="roomy" aria-labelledby={titleId} className="dcp" data-layout="cards">
        <Container>{head}</Container>
        <ul ref={rowRef} className="dcp-cards" aria-label={c.eyebrow}>
          {c.stats.map((s, i) => (
            <li key={s.title ?? s.value}>
              <article className="dcp-stat dcp-card">
                <span className="dcp-num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="dcp-title">{s.title}</h3>
                {/* always there (empty without a line), so the figures line up across a row */}
                <p className="dcp-line">{s.line}</p>
                <p className="dcp-fig">
                  <b>{s.value}</b>
                  <span>{s.label}</span>
                </p>
                {s.points?.length ? (
                  <ul className="dcp-points">
                    {s.points.map((pt) => (
                      <li key={pt}>
                        <CheckIcon weight="bold" aria-hidden="true" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            </li>
          ))}
        </ul>
        <div className="dcp-dots">
          <ScrollDots scroller={rowRef} count={c.stats.length} itemName="pillars" fill="solid" />
        </div>
      </Section>
    );
  }

  return (
    <Section ref={ref} id={id} density="roomy" aria-labelledby={titleId} className="dcp">
      <Container>
        <div className="dcp-wrap">
          {head}
          <dl className="dcp-grid">
            {c.stats.map((s) => (
              <div key={s.label} className="dcp-stat">
                <dd>{s.value}</dd>
                <dt>{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </Section>
  );
}
