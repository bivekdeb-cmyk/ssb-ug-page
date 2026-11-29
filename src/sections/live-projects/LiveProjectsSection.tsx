'use client';
/**
 * Live consulting projects: one photo card per company brief, in the faculty section's
 * frame (PeopleShowcase's: the same header, arrows, looping row with progress dots,
 * and the entrance; ../SSB---Page, read in place). On phones, two rows of landscape cards (2026-11-11).
 * The card follows scaler.com/online-pgp-in-business-and-ai's case cards: the
 * photo fills it, the company sits on the photo's dark base over a hairline, the brief
 * under it. Content from the SSB concept site (ssb-school-concept.vercel.app, "Live
 * projects"). A card shows its photo when `image` names a file in public/live-projects: the
 * photos are generated stand-ins (Magnific, 2026-10-06), one still life per brief, no people and
 * no brand marks, until brand imagery is supplied.
 */
import { Title } from '@/sections/shared/Title';
import * as React from 'react';
import { Badge, Container, Heading, Section, Text } from '@kishanscaler/ssx-ui';
import { HScrollerTrack, useHScroller } from '@/sections/faculty/HScroller';
import { useSectionEntrance } from '@/sections/faculty/useSectionEntrance';
import { ScrollDots } from '@/sections/shared/ScrollDots';
import { liveProjectsUg } from '@/content/ug';
import '@/sections/faculty/story-card.css';
import './live-projects.css';

const DEFAULT_PROJECTS: Project[] = [
  // UG (the copy deck): the project tag (`title`), the brand, a one-line brief
  {
    company: 'Mokobara',
    title: 'International expansion',
    desc: 'Design the APAC expansion plan for a ₹200 Cr luggage brand.',
    image: 'mokobara',
  },
  {
    company: 'AJIO',
    title: 'Conversion',
    desc: 'Find where shoppers drop off between discovery and checkout, and fix it.',
    image: 'ajio',
  },
  {
    company: 'Practo',
    title: 'Healthcare growth',
    desc: 'Grow healthcare transactions across primary, secondary and tertiary care.',
    image: 'practo',
  },
  {
    company: 'Quenzy',
    title: 'Go-to-market',
    desc: 'Find product-market fit and plan the launch for an emerging brand.',
    image: 'quenzy',
  },
  {
    company: 'Meolaa',
    title: 'App launch',
    desc: 'Build the roadmap for launching a new consumer app.',
    image: 'meolaa',
  },
  // PLACEHOLDER photo: StockGro's stand-in still life, until a family-business photo arrives
  {
    company: 'Your family’s business',
    title: 'Family business',
    desc: 'Diagnose the business and build its digital, export or AI growth plan.',
    image: 'stockgro',
  },
];

/** Rows on a phone (2026-11-11, the user's ask): the dots count columns of this many cards. */
const PHONE_ROWS = 2;

type Project = {
  company: string;
  title: string;
  desc: string;
  /** a file name in public/live-projects, without the extension */ image?: string;
};

/** The generated stand-in photos, on (back on 2026-10-06, the team's call). false: each card stands
 * on a green ground instead. */
const SHOW_PHOTOS = true;

function ProjectCard({
  project: p,
  priority = false,
  logo,
  photos = SHOW_PHOTOS,
}: {
  project: Project;
  priority?: boolean;
  logo?: string;
  photos?: boolean;
}) {
  return (
    <article className="ssx-card lp-card" data-align="start" data-photo={photos && p.image ? '' : undefined}>
      {photos && p.image ? (
        <div className="ssx-card__media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/live-projects/${p.image}.jpg`}
            alt=""
            width={720}
            height={960}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            data-part="photo"
          />
          {/* the same photo again, blurred and shown only towards the foot: the progressive blur the text stands on */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="lp-soft"
            src={`/live-projects/${p.image}.jpg`}
            alt=""
            width={720}
            height={960}
            loading="lazy"
            decoding="async"
            aria-hidden="true"
          />
        </div>
      ) : null}
      <div className="lp-content">
        {/* the company where the faculty card has its logo: first, over a hairline */}
        <p className="lp-company" data-part="title">
          {logo ? (
            // the company's own logo in white, in place of its name (the deck variant, /v7, 2026-10-28)
            // eslint-disable-next-line @next/next/no-img-element
            <img className="lp-logo" src={logo} alt={p.company} loading="lazy" decoding="async" />
          ) : (
            p.company
          )}
        </p>
        <h3 className="lp-title" data-part="title">
          {p.title}
        </h3>
        <p className="lp-desc" data-part="description">
          {p.desc}
        </p>
      </div>
    </article>
  );
}

/** `logos` (the deck variant, /v7, 2026-10-28): each company's logo, in white, in place of its name.
 *  `photos={false}` (UG): no stand-in still lifes, each card on the deep green ground, shorter. */
/** `content` (/v2, 2026-11-27): another page's header, chips and briefs; the briefs' `image` as PROJECTS'. */
export function LiveProjectsSection({
  logos,
  photos = SHOW_PHOTOS,
  content,
  head,
}: {
  /** another page's header (/v4, 2026-11-29) over the default projects and chips */
  head?: { eyebrow: string; title: string; sub?: string };
  logos?: Record<string, string>;
  photos?: boolean;
  content?: { eyebrow: string; title: string; sub?: string; chips: string[]; projects: Project[] };
} = {}) {
  const PROJECTS = content?.projects ?? DEFAULT_PROJECTS;
  const { ref, goTo } = useHScroller();
  const phoneRef = React.useRef<HTMLUListElement>(null);
  const sectionRef = React.useRef<HTMLElement>(null);
  useSectionEntrance(sectionRef);
  // a short list needs a third copy for the ticker to wrap seamlessly (as PeopleShowcase does)
  const copies = PROJECTS.length < 8 ? 3 : 2;

  return (
    <Section
      ref={sectionRef}
      id="live-projects"
      density="roomy"
      aria-labelledby="live-projects-title"
      className="overflow-x-clip"
      data-photos={photos ? undefined : 'off'}
    >
      <Container>
        <div
          data-enter="header"
          className="mb-10 flex flex-col gap-6 sm:mb-12 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="flex max-w-(--size-measure-max) flex-col gap-3">
            <Heading as="p" size="eyebrow" className="text-content-brand" data-enter="eyebrow">
              {head ? head.eyebrow : content ? content.eyebrow : 'Work on live projects'}
            </Heading>
            <Heading as="h2" size="display" id="live-projects-title" data-enter="headline">
              <Title
                text={
                  head
                    ? head.title
                    : content
                      ? content.title
                      : 'Solve real case studies.|By companies you know.'
                }
              />
            </Heading>
            {(head ? !head.sub : content && !content.sub) ? null : (
              <Text size="lg" tone="secondary" data-enter="sub">
                {head ? head.sub : content ? content.sub : liveProjectsUg.sub}
              </Text>
            )}
            {/* UG: the deck's chip strip, as the other curriculum pillars show theirs */}
            <ul className="ug-chips" data-enter="sub">
              {(content?.chips ?? liveProjectsUg.chips).map((c) => (
                <li key={c}>
                  <Badge tone="brand" size="lg">
                    {c}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>

      {/* Phones: two rows of landscape cards, scrolled sideways together (2026-11-11, the user's ask;
          was the card stack). The list once, no ticker; a dot per column. */}
      <div className="lp-phone">
        <ul ref={phoneRef} className="lp-phone-row" aria-label="Live projects">
          {PROJECTS.map((p, i) => (
            <li key={p.company}>
              <ProjectCard project={p} logo={logos?.[p.company]} priority={i < 4} photos={photos} />
            </li>
          ))}
        </ul>
        <div className="lp-phone-dots">
          <ScrollDots
            scroller={phoneRef}
            count={Math.ceil(PROJECTS.length / PHONE_ROWS)}
            itemName="projects"
            fill="solid"
            autoplay={false}
          />
        </div>
      </div>

      {/* Tablet and up: the looping ticker row. */}
      <HScrollerTrack trackRef={ref} label="Live projects">
        {/* The ticker loops through copies of the list; only the first is real. */}
        {Array.from({ length: copies }, (_, c) =>
          PROJECTS.map((p, i) => {
            const copy = c > 0;
            return (
              <li
                key={`${c}-${p.company}`}
                data-copy={copy || undefined}
                aria-hidden={copy || undefined}
                inert={copy || undefined}
              >
                <ProjectCard
                  project={p}
                  logo={logos?.[p.company]}
                  priority={!copy && i < 5}
                  photos={photos}
                />
              </li>
            );
          }),
        )}
      </HScrollerTrack>
      <div className="hidden sm:block">
        <ScrollDots scroller={ref} count={PROJECTS.length} itemName="project" onSelect={goTo} />
      </div>
    </Section>
  );
}
