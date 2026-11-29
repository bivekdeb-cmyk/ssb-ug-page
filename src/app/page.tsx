import type { Metadata } from 'next';
import { deckHero, deckInternshipStats, deckLab, deckLiveLogos, deckStartups, deckUsps } from '@/content/deck';
import {
  heroTitles,
  ugA_vision,
  ugB_pillars,
  ugC_aiBuilt,
  ugC_backing,
  ugC_business,
  ugC_global,
  ugC_intern,
  ugD_admissions,
} from '@/content/ug';
import { AdmissionVideo } from '@/sections/admission/AdmissionVideo';
import { AdmissionsV4 } from '@/sections/admissions/AdmissionsV4';
import { BuiltCards } from '@/sections/built/BuiltCards';
import { CampusLifeSection, SuperMentorsSection } from '@/sections/community/CommunitySections';
import { CurriculumRail } from '@/sections/curriculum/CurriculumRail';
import { DeckCloseSection, DeckFaqSection } from '@/sections/deck/DeckFinale';
import { DeckFooter } from '@/sections/deck/DeckFooter';
import { DeckFounders } from '@/sections/deck/DeckFounders';
import { DeckGlobalImmersion } from '@/sections/deck/DeckGlobalImmersion';
import { DeckOutcomes } from '@/sections/deck/DeckOutcomes';
import {
  DeckAiProductsSection,
  DeckBusinessFacts,
  DeckBusinessSection,
  DeckImmersionsSection,
  DeckStoriesSection,
  DeckUsp,
  DeckUspHead,
} from '@/sections/deck/DeckSections';
import { HeroFrame } from '@/sections/hero/frame/HeroFrame';
import { Curriculum, HomeNav, ScrollRefresh } from '@/sections/home/client';
import { InnovationLabSection } from '@/sections/innovation-lab/InnovationLabSection';
import { InternshipSection } from '@/sections/internship/InternshipSection';
import { LiveProjectsSection } from '@/sections/live-projects/LiveProjectsSection';
import { PeopleTabsSection } from '@/sections/people-tabs/PeopleTabsSection';
import { CalmEntrance } from '@/sections/shared/CalmEntrance';
import { BottomNav } from '@/sections/site/BottomNav';
import { Tone } from '@/sections/tone/Tone';
import './v6.css';
import '@/sections/deck/tokens.css';
import '@/sections/ug/ug-dark.css';
import '@/sections/ug/ug-slice-a.css';
import '@/sections/ug/ug-slice-b.css';
import '@/sections/ug/ug-slice-c.css';
import '@/sections/ug/ug-slice-d.css';

export const metadata: Metadata = { title: 'UG Programme · Scaler School of Business' };

/**
 * The SSB UG programme's landing page: the copy deck ("SSB UG: Website copy", Nov 2026), in its order,
 * built only from the SSB main page's own sections (2026-11-27, the stakeholders' review: no UG-only
 * components), given the UG copy through optional props (content/ug.ts, deck.ts). Dark, broken up by
 * two bands on the brand's deep green (`Tone green`: the careers and admissions);
 * photos only where they prove something (faces, products, campus), so the page reads shorter. What the
 * main page drew for a light ground is brought over in sections/ug/ug-dark.css; ug-slice-*.css hold each
 * stretch's own overrides.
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
        {/* the hero carries the proof bar's two figures the outcomes don't (content/deck.ts, deckHero) */}
        <Tone>
          <HeroFrame content={deckHero} variant="deck" tone="dark" title={title} />
        </Tone>
        {/* the launch video on the /admission page's video band: the page's first green band */}
        <Tone>
          <AdmissionVideo content={ugA_vision} id="vision" />
        </Tone>
        {/* 2 */}
        <Tone>
          <DeckFounders />
        </Tone>
        {/* 3 */}
        <Tone>
          <BuiltCards content={deckStartups} variant="deck" hideSector phoneRows={2} statOnPhoto={false} />
        </Tone>
        {/* the careers on the page's second green band (2026-11-27, the user's ask); the hero's two
            proof figures are among its figures now */}
        <Tone green>
          <DeckOutcomes ticker />
        </Tone>
        {/* 4: the six pillars on the main page's photo stage (DeckGlobalImmersion, a pillar a stop), on
            dark (2026-11-27, the user's ask) */}
        <Tone>
          <DeckGlobalImmersion content={ugB_pillars} id="pillars" />
        </Tone>
        {/* 5 */}
        <Tone>
          <PeopleTabsSection groups={['faculty']} drift />
        </Tone>
        <Tone>
          <PeopleTabsSection groups={['investors', 'mentors']} id="mentors" label="Investors, founders and mentors" stack />
        </Tone>
        {/* 6 */}
        {/* no photo mosaic: campus life plays the same moment below; the startups carry the proof */}
        <Tone>
          <InnovationLabSection band={deckLab.band} ventures={deckLab.ugVentures} variant="deck" builtCards />
        </Tone>
        {/* 7 the five pillars, each on the main page's own USP sections as the main page renders them
            (2026-11-27, the user's correction: image-led, not text cards): the UG businesses, backing,
            AI builds and interns as the main page's photo cards; the global immersion its own section */}
        <Tone>
          <DeckUspHead />
          <CurriculumRail
            sections={[
              {
                ...deckUsps.items[2],
                num: '01',
                line: undefined,
                node: (
                  <DeckUsp num="01" usp="03" label={deckUsps.items[2].label}>
                    {/* as the main page: the domestic immersions, then the global immersion's own section
                        (its photo stage and the destinations' rail) */}
                    <DeckImmersionsSection track={false} />
                    <DeckGlobalImmersion content={ugC_global} />
                  </DeckUsp>
                ),
              },
              {
                ...deckUsps.items[0],
                num: '02',
                line: undefined,
                node: (
                  <DeckUsp num="02" usp="01" label={deckUsps.items[0].label}>
                    <DeckBusinessSection content={ugC_business} carousel />
                    <DeckBusinessFacts content={ugC_backing} />
                  </DeckUsp>
                ),
              },
              {
                ...deckUsps.items[1],
                num: '03',
                line: undefined,
                node: (
                  <DeckUsp num="03" usp="02" label={deckUsps.items[1].label}>
                    <DeckAiProductsSection built={ugC_aiBuilt} />
                    <Curriculum part="ai" aiCarousel deck />
                  </DeckUsp>
                ),
              },
              {
                ...deckUsps.items[3],
                num: '04',
                line: undefined,
                node: (
                  <DeckUsp num="04" label={deckUsps.items[3].label}>
                    <LiveProjectsSection logos={deckLiveLogos} />
                  </DeckUsp>
                ),
              },
              {
                ...deckUsps.items[4],
                num: '05',
                line: undefined,
                node: (
                  <DeckUsp num="05" label={deckUsps.items[4].label}>
                    <InternshipSection stats={deckInternshipStats} reels="framed" head={ugC_intern.head} people={ugC_intern.people} />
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
        {/* the page's last green band: admissions, the FAQ and the closing band back on dark after it */}
        <Tone green>
          <AdmissionsV4 content={ugD_admissions} parts="top" ctasId="waitlist" />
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
