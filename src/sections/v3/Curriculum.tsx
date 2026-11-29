import './curriculum.css';
import type { ReactNode } from 'react';
import { v3Curriculum, type V3CurItem } from '@/content/v3/curriculum';
import { V3Card, V3Carousel, V3CarouselControls, V3Reveal, V3Section, type V3CardProps } from './system';
import { Chapter, Row } from './curriculum/Chapter';
import { CurriculumNav } from './curriculum/CurriculumNav';
import { LogoTile, StatRow, TitleLogo, ToolStrip } from './curriculum/marks';

const C = v3Curriculum;
const NAV = [C.business, C.ai, C.immersions, C.projects, C.internships].map((c) => ({
  label: c.nav,
  anchor: c.anchor,
}));

/** Places and things: 3:2, ~2.6 per view at 1440 (the carousel's `wide` row). People: 4:5 (`people`). */
const WIDE = '(min-width: 1056px) 36vw, (min-width: 672px) 55vw, 85vw';
const PEOPLE = '(min-width: 1056px) 23vw, (min-width: 672px) 31vw, 85vw';

/** The card's media: the photo; else the brand's mark on the forest tile; else the name on it. */
const visual = (x: V3CurItem, tile = x.title): Pick<V3CardProps, 'image' | 'media' | 'tile'> =>
  x.image ? { image: x.image } : x.logo ? { media: <LogoTile logo={x.logo} /> } : { tile };

/** The card's title: the brand's mark in its place where the repo has one, else the written name. */
const brand = (x: V3CurItem): ReactNode => (x.logo ? <TitleLogo logo={x.logo} /> : x.title);

/** A photo-led row of places and things (3:2): tag, title, line. */
function WideRow({
  id,
  label,
  items,
  titles,
}: {
  id: string;
  label: string;
  items: readonly V3CurItem[];
  titles?: 'logo';
}) {
  return (
    <V3Carousel id={id} label={label} variant="wide">
      {items.map((x) => (
        <V3Card
          key={x.title}
          {...visual(x)}
          ratio="3/2"
          eyebrow={x.tag}
          title={titles === 'logo' ? brand(x) : x.title}
          titleAs="h4"
          body={x.text}
          sizes={WIDE}
        />
      ))}
    </V3Carousel>
  );
}

/**
 * Curriculum (the PDF's Section 7): the section's name, a sticky chapter nav (five anchor links under the
 * site nav; a pill row on phones), then the five pillars in the PDF's order. Every chapter is a head
 * (Eyebrow → h3 → subhead → chips) and left-right rows only, each row under its PDF title where it has
 * one: the four businesses and "Built by Scaler students"; the four AI products, the tool strip, "Your AI
 * journey" and "Built with AI at Scaler"; the global immersions and "Learn on the ground, across India";
 * the six live projects; the five stat cards and "Where Scaler students intern".
 */
export function Curriculum() {
  const { business: bz, ai, immersions: im, projects: pj, internships: it } = C;
  const titleId = `${C.id}-title`;
  return (
    <V3Section id={C.id} reveal={false} labelledBy={titleId} className="v3-cur">
      <V3Reveal as="header" className="v3-head v3-head--label v3-cur-head">
        <div className="v3-head-text">
          <h2 id={titleId} className="v3-eyebrow">
            {C.eyebrow}
          </h2>
        </div>
      </V3Reveal>

      <div className="v3-cur-body">
        <CurriculumNav items={NAV} />

        {/* Pillar 1 · Build 4 real businesses */}
        <Chapter id={bz.anchor} eyebrow={bz.eyebrow} title={bz.title} chips={bz.chips}>
          <Row>
            <V3Carousel label="The 4 businesses" variant="people" perViewPhone={2.2} className="v3-cur-tiles">
              {bz.businesses.map((x) => (
                <V3Card key={x.title} title={x.title} titleAs="h4" body={x.text} className="v3-cur-tile" />
              ))}
            </V3Carousel>
          </Row>
          <Row label={bz.built.label} controls={<V3CarouselControls for="curriculum-built-row" />}>
            <WideRow id="curriculum-built-row" label={bz.built.label} items={bz.built.items} titles="logo" />
          </Row>
        </Chapter>

        {/* Pillar 2 · Ship 4+ AI products */}
        <Chapter
          id={ai.anchor}
          eyebrow={ai.eyebrow}
          title={ai.title}
          lead={ai.lead}
          chips={ai.chips}
          controls={<V3CarouselControls for="curriculum-ai-row" />}
        >
          <Row>
            <WideRow id="curriculum-ai-row" label="The 4 products you’ll ship" items={ai.products} />
            <ToolStrip tools={ai.tools} more={ai.toolsMore} />
          </Row>
          <Row label={ai.journey.label} controls={<V3CarouselControls for="curriculum-journey-row" />}>
            <V3Carousel
              id="curriculum-journey-row"
              label={ai.journey.label}
              variant="people"
              perViewPhone={2.2}
              className="v3-cur-tiles"
            >
              {ai.journey.steps.map((s) => (
                <V3Card
                  key={s.when}
                  eyebrow={s.when}
                  title={s.name}
                  titleAs="h4"
                  className="v3-cur-tile v3-cur-step"
                />
              ))}
            </V3Carousel>
          </Row>
          <Row label={ai.built.label} controls={<V3CarouselControls for="curriculum-ai-built-row" />}>
            <WideRow id="curriculum-ai-built-row" label={ai.built.label} items={ai.built.items} />
          </Row>
        </Chapter>

        {/* Pillar 3 · Immersions */}
        <Chapter id={im.anchor} eyebrow={im.eyebrow} title={im.title} lead={im.lead} chips={im.chips}>
          <Row label={im.global.label} controls={<V3CarouselControls for="curriculum-global-row" />}>
            <WideRow id="curriculum-global-row" label={im.global.label} items={im.global.items} />
          </Row>
          <Row label={im.domestic.label} controls={<V3CarouselControls for="curriculum-domestic-row" />}>
            {/* the company named in the title; its mark (Swiggy) on the tile where there's no photo */}
            <WideRow id="curriculum-domestic-row" label={im.domestic.label} items={im.domestic.items} />
          </Row>
        </Chapter>

        {/* Pillar 4 · Live consulting projects */}
        <Chapter
          id={pj.anchor}
          eyebrow={pj.eyebrow}
          title={pj.title}
          lead={pj.lead}
          chips={pj.chips}
          controls={<V3CarouselControls for="curriculum-projects-row" />}
        >
          <Row>
            <WideRow id="curriculum-projects-row" label="Live projects" items={pj.items} titles="logo" />
          </Row>
        </Chapter>

        {/* Pillar 5 · Internships from Year 1 */}
        <Chapter id={it.anchor} eyebrow={it.eyebrow} title={it.title}>
          <Row>
            <StatRow items={it.stats} labelledBy={`${it.anchor}-title`} />
          </Row>
          <Row label={it.people.label} controls={<V3CarouselControls for="curriculum-interns-row" />}>
            <V3Carousel id="curriculum-interns-row" label={it.people.label} variant="people">
              {it.people.items.map((x) => (
                <V3Card
                  key={x.title}
                  {...visual(x, x.tag)}
                  ratio="4/5"
                  logo={'logo' in x ? x.logo : undefined}
                  logoAt="eyebrow"
                  eyebrow={'logo' in x ? undefined : x.tag}
                  title={x.title}
                  titleAs="h4"
                  body={x.text}
                  meta={x.school}
                  sizes={PEOPLE}
                />
              ))}
            </V3Carousel>
          </Row>
        </Chapter>
      </div>
    </V3Section>
  );
}
