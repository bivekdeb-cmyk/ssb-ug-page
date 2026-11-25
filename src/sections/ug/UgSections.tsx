'use client';

/**
 * The UG page's sections that the PGP page had no like for, each put together from the site's own
 * parts: the page's header (eyebrow, display title, sub-line), `RowSection` and `StoryCard` for every
 * sideways row, `MediaSlot` for a photo or a film still to come, the admissions cards, and the design
 * system's Badge, Button and Link. Copy: content/ug.ts.
 */
import * as React from 'react';
import { Badge, Button, Container, Heading, Link, Section, Text } from '@kishanscaler/ssx-ui';
import {
  ArrowUpRight,
  CheckIcon,
  DownloadSimple,
} from '@phosphor-icons/react';

import {
  admissionsUg,
  ai,
  build,
  immersionsUg,
  internshipsUg,
  pillars,
  proof,
  vision,
  WAITLIST,
  type Tagged,
} from '@/content/ug';
import { MediaSlot } from '@/sections/shared/MediaSlot';
import { ScrollDots } from '@/sections/shared/ScrollDots';
import '@/sections/deck/deck.css';
import { Title } from '@/sections/shared/Title';
import { CurriculumRail } from '@/sections/curriculum/CurriculumRail';
import { DeckUsp } from '@/sections/deck/DeckSections';
import { Showcase } from './Showcase';
import '@/sections/admissions/admissions-v4.css';
import './ug.css';

/** The page's section header, with an optional row of chips under it. */
function Head({
  id,
  eyebrow,
  title,
  sub,
  chips,
  as = 'h2',
}: {
  id: string;
  eyebrow?: string;
  title: string;
  sub?: string;
  chips?: string[];
  as?: 'h2' | 'h3';
}) {
  return (
    <div className="ug-head">
      {eyebrow ? (
        <Heading as="p" size="eyebrow" className="text-content-brand">
          {eyebrow}
        </Heading>
      ) : null}
      <Heading as={as} size="display" id={id}>
        <Title text={title} />
      </Heading>
      {sub ? (
        <Text size="lg" tone="secondary">
          {sub}
        </Text>
      ) : null}
      {chips ? (
        <ul className="ug-chips">
          {chips.map((c) => (
            <li key={c}>
              <Badge tone="brand" size="lg">
                {c}
              </Badge>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

/**
 * A row of tagged cards (a venture, a project, an internship) on the page's padded photo card (the
 * "4 businesses" card: the photo inset 12px, then a tag, the title and a line), scrolled sideways with
 * the page's dots and arrows. A sub-line under the row's title.
 */
function TaggedRow({ id, title, sub, items, itemName }: { id: string; title: string; sub?: string; items: Tagged[]; itemName: string }) {
  const rowRef = React.useRef<HTMLUListElement>(null);
  return (
    <Section density="roomy" aria-labelledby={`${id}-title`} className="dk-tight-top ug-row">
      <Container>
        <div className="ug-row-head">
          <Heading as="h3" size="2" id={`${id}-title`} className="dk-facts-head">
            {title}
          </Heading>
          {sub ? <p className="ug-row-sub">{sub}</p> : null}
        </div>
        <ul ref={rowRef} className="dk-facts" aria-label={title}>
          {items.map((it) => (
            <li key={it.title} className="dk-photo-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={it.media ?? '/ug/photo-to-come.svg'} alt="" loading="lazy" decoding="async" data-part="photo" style={it.position ? { objectPosition: it.position } : undefined} />
              <div className="dk-photo-card-body">
                <p className="ug-card-tag">{it.tag}</p>
                <p className="dk-card-title" data-part="title">
                  {it.title}
                </p>
                <p className="dk-card-text" data-part="description">
                  {it.text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
      <div className="dk-facts-dots">
        <ScrollDots scroller={rowRef} count={items.length} itemName={itemName} fill="solid" autoplay={false} />
      </div>
    </Section>
  );
}

/** A figure that counts up to its number the first time it is seen ("1,200+" from 0); a figure with
 *  no number in it ("₹X Cr+") is shown as it is. Reduced motion: the final figure at once. */
function CountFigure({ value }: { value: string }) {
  const m = /^(\D*)([\d,]+)(.*)$/.exec(value);
  const target = m ? Number(m[2].replace(/,/g, '')) : null;
  const ref = React.useRef<HTMLSpanElement>(null);
  const [n, setN] = React.useState<number | null>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el || target === null) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const run = (t: number) => {
          const p = Math.min(1, (t - t0) / 1400);
          setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(run);
        };
        raf = requestAnimationFrame(run);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target]);

  if (!m || target === null) return <span ref={ref}>{value}</span>;
  const shown = (n ?? target).toLocaleString('en-IN');
  return (
    <span ref={ref} aria-label={value}>
      {m[1]}
      {shown}
      <i>{m[3]}</i>
    </span>
  );
}

/**
 * The proof band, straight under the hero (the hero's film fades into the page's ground, and the band
 * rises out of it): four large figures between hairlines on a soft mint glow, each counting up as it
 * comes into view, its unit in mint, what it counts under it.
 */
export function ProofBar() {
  return (
    <Section density="tight" aria-label="Scaler in numbers" className="ug-proof">
      <Container>
        <dl className="ug-proof-row">
          {proof.map((p) => (
            <div key={p.label} className="ug-proof-fig">
              <dt>
                <CountFigure value={p.value} />
              </dt>
              <dd>{p.label}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  );
}

/** The vision behind the programme: the launch video's place (a poster and a play mark until it arrives). */
export function VisionSection() {
  return (
    <Section density="roomy" aria-labelledby="vision-title" className="ug-vision">
      <Container>
        <Head id="vision-title" eyebrow={vision.eyebrow} title={vision.title} />
        <MediaSlot src={vision.poster} label={vision.mediaLabel} ratio="16 / 9" video />
      </Container>
    </Section>
  );
}

const PILLAR_RAIL_ICON = { faculty: 'sessions', build: 'learn', intern: 'internship', ai: 'ai', globe: 'immersions', projects: 'projects' } as const;

/**
 * Section 4: the six pillars, laid out as the curriculum is (the user's ask): the numbered list held
 * at the left (CurriculumRail), each pillar a block of its own scrolling past at the right under its
 * numbered tag (DeckUsp). A block: the pillar's photo with its headline figure on a glass plate, beside
 * its title, line and three points; under them, three real examples of it.
 */
export function PillarsSection() {
  return (
    <div id="pillars" className="ug-prail">
      <Section density="roomy" aria-labelledby="pillars-title" className="dk-usp-head">
        <Container>
          <Head id="pillars-title" eyebrow={pillars.eyebrow} title={pillars.title} />
        </Container>
      </Section>
      <CurriculumRail
        sections={pillars.items.map((p, i) => {
          const num = String(i + 1).padStart(2, '0');
          return {
            id: `pillar-${p.icon}`,
            num,
            // the rail's own label, short, so the bar fits on a tablet and a phone
            label: p.short,
            icon: PILLAR_RAIL_ICON[p.icon],
            node: (
              <DeckUsp num={num} label={p.title}>
                <Section density="roomy" aria-labelledby={`pillar-${p.icon}-title`} className="ug-pb-sec">
                  <Container>
                    <div className="ug-pb">
                      <div className="ug-pb-media">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p.image} alt="" loading="lazy" decoding="async" data-part="photo" />
                        <p className="ug-pc-stat">
                          <b>{p.stat.value}</b>
                          <span>{p.stat.label}</span>
                        </p>
                      </div>
                      <div className="ug-pb-copy">
                        <Heading as="h3" size="1" id={`pillar-${p.icon}-title`}>
                          {p.title}
                        </Heading>
                        <p className="ug-pb-line">{p.line}</p>
                        <ul className="ug-pc-points">
                          {p.points.map((pt) => (
                            <li key={pt}>
                              <CheckIcon weight="bold" aria-hidden="true" />
                              {pt}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <p className="ug-pb-k">Real examples</p>
                    <ul className="ug-pb-examples">
                      {p.examples.map((ex) => (
                        <li key={ex.title}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={ex.image} alt="" loading="lazy" decoding="async" />
                          <span>
                            <b>{ex.title}</b>
                            <small>{ex.text}</small>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </Container>
                </Section>
              </DeckUsp>
            ),
          };
        })}
      />
    </div>
  );
}

/**
 * Curriculum pillar 1, its head: the deck's eyebrow and headline, then what backs the four businesses
 * as a bento (the deck's chip strip, made visual): the fund as a figure tile, the demo days, the SST
 * co-founders and the labs each on a photo.
 */
export function BuildHead() {
  const rowRef = React.useRef<HTMLUListElement>(null);
  const rest = build.backing.filter((b) => !b.feature);
  return (
    <Section density="roomy" aria-labelledby="build-title" className="ug-flush">
      <Container>
        <Head id="build-title" eyebrow={build.eyebrow} title={build.title} />
        <ul className="ug-bb" aria-label="What backs the four businesses">
          {build.backing.map((b, i) => (
            <li key={b.title} className="ug-bb-tile" data-kind={b.kind} data-i={i} data-feature={b.feature || undefined}>
              {b.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="ug-bb-photo" src={b.image} alt="" loading="lazy" decoding="async" style={b.position ? { objectPosition: b.position } : undefined} />
              ) : null}
              {b.tag ? <span className="ug-bb-tag">{b.tag}</span> : null}
              {b.logos ? (
                <span className="ug-bb-logos">
                  {b.logos.map((l) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={l.name} src={l.src} alt={l.name} loading="lazy" decoding="async" />
                  ))}
                </span>
              ) : null}
              <div className="ug-bb-copy">
                {b.value ? <p className="ug-bb-value">{b.value}</p> : null}
                <p className="ug-bb-title">{b.title}</p>
                <p className="ug-bb-text">{b.text}</p>
                {b.steps ? (
                  <ol className="ug-bb-steps" aria-label="How the fund works">
                    {b.steps.map((st, n) => (
                      <li key={st}>
                        <span>{String(n + 1).padStart(2, '0')}</span>
                        {st}
                      </li>
                    ))}
                  </ol>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
        {/* phones (2026-11-26, the user's ask): the three tiles after the fund as a sideways row of the
            page's photo cards, the photo inset at the top and the words under it, as the other rows */}
        <div className="ug-bb-phone">
          <ul ref={rowRef} className="dk-facts" aria-label="More that backs the four businesses">
            {rest.map((b) => (
              <li key={b.title} className="dk-photo-card ug-bb-pcard">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={b.image} alt="" loading="lazy" decoding="async" data-part="photo" />
                {b.logos ? (
                  <span className="ug-bb-logos">
                    {b.logos.map((l) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img key={l.name} src={l.src} alt={l.name} loading="lazy" decoding="async" />
                    ))}
                  </span>
                ) : null}
                <div className="dk-photo-card-body">
                  <p className="dk-card-title" data-part="title">
                    {b.title}
                  </p>
                  <p className="dk-card-text" data-part="description">
                    {b.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <div className="dk-facts-dots">
            <ScrollDots scroller={rowRef} count={rest.length} itemName="card" fill="solid" autoplay={false} />
          </div>
        </div>
      </Container>
    </Section>
  );
}

/** Curriculum pillar 1, its foot: what Scaler students built. */
export function BuildRow() {
  return <TaggedRow id="build-row" title={build.carouselTitle} sub={build.carouselSub} items={build.carousel} itemName="venture" />;
}

/** Curriculum pillar 3: the global immersions, a tall photo stage with a tab to a city. */
export function GlobalStage() {
  const c = immersionsUg;
  return (
    <div className="ug-global" style={{ '--ug-sc-n': c.global.length } as React.CSSProperties}>
      <div className="ug-global-head">
        <Heading as="h3" size="1" id="cities-title">
          Global Immersions
        </Heading>
        <p>~1 week, in Years 2 and 3</p>
      </div>
      <Showcase
        id="cities-sc"
        layout="strip"
        label="Global immersions"
        items={c.global.map((g) => {
          const m = /^(.*) \((.*)\)$/.exec(g.title);
          return { title: m ? m[1] : g.title, note: m ? m[2] : undefined, tag: g.tag, line: g.text, image: g.media ?? '/ug/photo-to-come.svg' };
        })}
      />
    </div>
  );
}

/**
 * Curriculum pillar 5, its head: the internship figures and what they mean, as one composition (it
 * replaces the placement card's layout here, which nested a card in a card in a card and crowded the
 * rail's narrower column). A panel of five figures split by hairlines, each the figure over one line;
 * then a banner, its photo at the left and at the right the claim, three points and the action.
 */
export function InternHighlights() {
  const c = internshipsUg;
  return (
    <Section density="roomy" id="internship" aria-labelledby="internship-title" className="ug-ih">
      <Container>
        <Head id="internship-title" eyebrow={c.eyebrow} title={c.title} />
        <dl className="ug-ih-stats">
          {c.figures.map((f) => (
            <div key={f.label} className="ug-ih-stat">
              <dt>
                {f.value}
                {f.unit ? <small>{f.unit}</small> : null}
              </dt>
              <dd>{f.label}</dd>
            </div>
          ))}
        </dl>
        <article className="ug-ih-banner">
          <div className="ug-ih-media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.banner.image} alt={c.banner.alt} loading="lazy" decoding="async" />
          </div>
          <div className="ug-ih-copy">
            <p className="ug-ih-kicker">{c.banner.kicker}</p>
            <h3 className="ug-ih-title">{c.banner.title}</h3>
            <ul className="ug-pc-points">
              {c.banner.points.map((pt) => (
                <li key={pt}>
                  <CheckIcon weight="bold" aria-hidden="true" />
                  {pt}
                </li>
              ))}
            </ul>
            <div>
              <Button asChild size="md">
                <a href={WAITLIST}>
                  Join the early waitlist
                  <ArrowUpRight weight="bold" aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </article>
      </Container>
    </Section>
  );
}

/** Curriculum pillar 5, its foot: where Scaler students intern. */
export function InternRow() {
  return <TaggedRow id="intern-row" title={internshipsUg.carouselTitle} sub={internshipsUg.carouselSub} items={internshipsUg.carousel} itemName="internship" />;
}

/** Curriculum pillar 2, its foot: what students built with AI. */
export function AiBuilt() {
  return <TaggedRow id="ai-row" title={ai.carouselTitle} sub={ai.carouselSub} items={ai.carousel} itemName="project" />;
}

/** Section 10: eligibility at the left, the five steps at the right, on the site's admissions cards. */
export function AdmissionsUg() {
  const c = admissionsUg;
  return (
    <Section id="admissions" density="roomy" aria-labelledby="ad4-title" className="ad4">
      <Container>
        <div className="ad4-top">
          <div className="ad4-left">
            <Heading as="p" size="eyebrow" className="text-content-brand">
              {c.eyebrow}
            </Heading>
            <Heading as="h2" size="display" id="ad4-title" className="ad4-title">
              {c.title} <span>{c.titleTail}</span>
            </Heading>
            <div className="ug-adm-elig">
              {c.eligibility.map((e) => (
                <div key={e.title} className="ad4-card ad4-elig">
                  <h3>{e.title}</h3>
                  <p>{e.text}</p>
                </div>
              ))}
            </div>
            <div className="ad4-ctas ug-adm-ctas" id="waitlist">
              <Button asChild size="lg">
                <a href={c.apply.href}>
                  {c.apply.label}
                  <ArrowUpRight weight="bold" aria-hidden="true" />
                </a>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <a href={c.brochure.href}>
                  {c.brochure.label}
                  <DownloadSimple weight="bold" aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>

          <div className="ad4-right">
            <div className="ad4-card ad4-proc">
              <h3>Admission process</h3>
              <ol className="ad4-steps">
                {c.steps.map((s, i) => (
                  <li key={s.title}>
                    <span>{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <b>{s.title}</b>
                      <small>{s.text}</small>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="ug-adm-more">
                <Link href={c.more.href} standalone trailingIcon="arrow">
                  {c.more.label}
                </Link>
              </p>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
