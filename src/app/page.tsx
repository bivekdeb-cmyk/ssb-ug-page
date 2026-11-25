import type { Metadata } from 'next';
import { Container, Section } from '@kishanscaler/ssx-ui';
import { deckHero, deckLab, deckLiveLogos, deckOutcomes, deckStartups, deckUsps } from '@/content/deck';
import { heroTitles } from '@/content/ug';
import { BuiltCards } from '@/sections/built/BuiltCards';
import { CampusLifeSection, SuperMentorsSection } from '@/sections/community/CommunitySections';
import { CurriculumRail } from '@/sections/curriculum/CurriculumRail';
import { DeckCloseSection, DeckFaqSection } from '@/sections/deck/DeckFinale';
import { DeckFooter } from '@/sections/deck/DeckFooter';
import { DeckFounders } from '@/sections/deck/DeckFounders';
import { DeckOutcomes } from '@/sections/deck/DeckOutcomes';
import {
  DeckAiProductsSection,
  DeckBusinessFacts,
  DeckImmersionsSection,
  DeckStoriesSection,
  DeckUsp,
  DeckUspHead,
} from '@/sections/deck/DeckSections';
import { UgHero } from '@/sections/ug/UgHero';
import { Curriculum, HomeNav, ScrollRefresh } from '@/sections/home/client';
import { InnovationLabSection } from '@/sections/innovation-lab/InnovationLabSection';
import { LiveProjectsSection } from '@/sections/live-projects/LiveProjectsSection';
import { PeopleTabsSection } from '@/sections/people-tabs/PeopleTabsSection';
import { CalmEntrance } from '@/sections/shared/CalmEntrance';
import { BottomNav } from '@/sections/site/BottomNav';
import { Tone } from '@/sections/tone/Tone';
import {
  AdmissionsUg,
  AiBuilt,
  BuildHead,
  BuildRow,
  GlobalStage,
  InternHighlights,
  InternRow,
  PillarsSection,
  ProofBar,
  VisionSection,
} from '@/sections/ug/UgSections';
import './v6.css';
import '@/sections/deck/tokens.css';
import '@/sections/ug/ug-dark.css';

export const metadata: Metadata = { title: 'UG Programme · Scaler School of Business' };

/**
 * The SSB UG programme's landing page: the copy deck ("SSB UG: Website copy", Nov 2026), in its order,
 * on the SSB main page's latest design (the deck variant, main as of 23 Nov 2026) and the ssx-ui design
 * system. Dark throughout: every section is a dark `Tone` (the main page mixes light and dark; here
 * `Tone` is dark unless told otherwise), `data-theme="dark"` on <html> and <main>, and what the main
 * page drew for a light ground is brought over in sections/ug/ug-dark.css.
 *
 *   1  hero, proof bar, the vision (launch video)
 *   2  world-class faculty: the founders' cards
 *   3  outcomes: the stories (the startup cards), the careers bento, the recruiter network
 *   4  the six pillars
 *   5  faculty, then mentors and investors
 *   6  the Innovation Lab
 *   7  the curriculum behind the numbered rail: build, AI, immersions, live projects, internships
 *   7b campus life · 8 Super Mentor sessions · 9 student voices · 10 admissions · 11 FAQ, the close
 *
 * The hero's headline: the deck's option 1; `?hero=2` and `?hero=3` show the other two.
 */
export default async function UgPage({ searchParams }: PageProps<'/'>) {
  const { hero } = await searchParams;
  const title = heroTitles[Number(hero) - 1];
  return (
    <>
      <main data-page="v7" data-entrance="calm" data-brand="ssb" data-theme="dark" className="bg-page text-content">
        <ScrollRefresh />
        <CalmEntrance />
        <HomeNav followTone pinned />
        <BottomNav
          instant
          items={[
            { label: 'Outcomes', target: 'built' },
            { label: 'Programme', target: 'pillars' },
            { label: 'Faculty', target: 'people' },
            { label: 'Curriculum', target: 'dk-usp-title' },
            { label: 'Admissions', target: 'admissions' },
          ]}
        />
        {/* 1 */}
        <Tone>
          <UgHero content={deckHero} title={title} />
          <ProofBar />
          <VisionSection />
        </Tone>
        {/* 2 */}
        <Tone>
          <DeckFounders />
        </Tone>
        {/* 3 */}
        <Tone>
          <BuiltCards content={deckStartups} variant="deck" hideSector phoneRows={2} />
        </Tone>
        <Tone>
          <DeckOutcomes ticker />
        </Tone>
        {/* 4 */}
        <Tone>
          <PillarsSection />
        </Tone>
        {/* 5 */}
        <Tone>
          <PeopleTabsSection groups={['faculty']} drift />
        </Tone>
        <Tone>
          <PeopleTabsSection groups={['investors', 'mentors']} id="mentors" label="Investors, founders and mentors" stack />
        </Tone>
        {/* 6 */}
        <Tone>
          <InnovationLabSection band={deckLab.band} variant="deck" builtCards />
        </Tone>
        {/* 7 */}
        <Tone>
          <DeckUspHead />
          <CurriculumRail
            sections={[
              {
                ...deckUsps.items[0],
                line: undefined,
                node: (
                  <DeckUsp num="01" label={deckUsps.items[0].label}>
                    <BuildHead />
                    <DeckBusinessFacts />
                    <BuildRow />
                  </DeckUsp>
                ),
              },
              {
                ...deckUsps.items[1],
                line: undefined,
                node: (
                  <DeckUsp num="02" label={deckUsps.items[1].label}>
                    <DeckAiProductsSection />
                    <Curriculum part="ai" aiCarousel deck />
                    <AiBuilt />
                  </DeckUsp>
                ),
              },
              {
                ...deckUsps.items[2],
                line: undefined,
                node: (
                  <DeckUsp num="03" label={deckUsps.items[2].label}>
                    <DeckImmersionsSection track={false} lead={<GlobalStage />} />
                  </DeckUsp>
                ),
              },
              {
                ...deckUsps.items[3],
                line: undefined,
                node: (
                  <DeckUsp num="04" label={deckUsps.items[3].label}>
                    <LiveProjectsSection logos={deckLiveLogos} />
                  </DeckUsp>
                ),
              },
              {
                ...deckUsps.items[4],
                line: undefined,
                node: (
                  <DeckUsp num="05" label={deckUsps.items[4].label}>
                    <InternHighlights />
                    <InternRow />
                  </DeckUsp>
                ),
              },
            ]}
          />
        </Tone>
        {/* 7b, 8, 9 */}
        <Tone>
          <CampusLifeSection />
        </Tone>
        <Tone>
          <SuperMentorsSection />
        </Tone>
        <Tone>
          <DeckStoriesSection />
        </Tone>
        {/* 10, 11 */}
        <Tone>
          <AdmissionsUg />
        </Tone>
        <Tone>
          <DeckFaqSection title="Questions, answered.|For students and parents." />
          <DeckCloseSection />
        </Tone>
      </main>
      <Tone>
        <DeckFooter />
      </Tone>
    </>
  );
}
