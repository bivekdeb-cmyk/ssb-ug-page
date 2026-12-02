import type { Metadata } from 'next';
import { deckAiProducts, deckClose, deckHero, deckInternshipStats, deckLab, deckLiveLogos, deckUsps } from '@/content/deck';
import { ugA_vision, ugB_pillars, ugC_backing, ugC_global, ugC_intern, ugD_admissions } from '@/content/ug';
import { v3Hero } from '@/content/v3/hero';
import {
  v4_aiBuilt,
  v4_built,
  v4_business,
  v4_deadline,
  v4_founderAvatars,
  v4_founderFeature,
  v4_heads,
  v4_internPeople,
  v4_marks,
  v4_trips,
} from '@/content/v4';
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
import { HeroFrame, HeroFrameDeadline } from '@/sections/hero/frame/HeroFrame';
import { Curriculum, HomeNav, ScrollRefresh } from '@/sections/home/client';
import { InnovationLabSection } from '@/sections/innovation-lab/InnovationLabSection';
import { InternshipSection } from '@/sections/internship/InternshipSection';
import { LiveProjectsSection } from '@/sections/live-projects/LiveProjectsSection';
import { ExtraMarksProvider } from '@/sections/people-tabs/marks-context';
import { PeopleTabsSection } from '@/sections/people-tabs/PeopleTabsSection';
import { CalmEntrance } from '@/sections/shared/CalmEntrance';
import { BottomNav } from '@/sections/site/BottomNav';
import { Tone } from '@/sections/tone/Tone';
import '@/sections/deck/tokens.css';
// what the main page drew for a light ground, brought onto the dark one (V1's); no UG restyle sheets
import '@/sections/ug/ug-dark.css';
import './v6.css';
// each stretch's own fixes: a the fold to the pillars; b faculty to the curriculum's first two; c the
// curriculum's last three; d campus to the footer
import './v6-a.css';
import './v6-b.css';
import './v6-c.css';
import './v6-d.css';

export const metadata: Metadata = { title: 'UG Programme · Scaler School of Business (V6, SSB main components)' };

/**
 * V6 (2026-12-02, the user's ask): the UG page as it stands (/v4's copy, photos, names and order), built only
 * from the SSB main page's own sections, each as the main page draws it, in the SSB design system's dark
 * theme. No new components and none of /v3's or /v4's (no /v3 hero, glance or pillars, no careers bento or
 * logo ticker, no forest palette or serif): where /v4 used one of those, the main page's own section takes its
 * place (HeroFrame, DeckOutcomes, DeckGlobalImmersion as the pillars' stage). Content changes go in
 * content/v4.ts, so /v4, /v5 and /v6 stay in step; dark-theme fixes in ./v6.css.
 */
export default function UgV6Page() {
  return (
    <>
      <main data-page="v7" data-entrance="calm" data-brand="ssb" data-theme="dark" className="bg-page text-content">
        <ScrollRefresh />
        <CalmEntrance />
        <HeroFrameDeadline deadline={v4_deadline} />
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
        {/* 1: the main page's hero, on /v4's headline, pills and actions */}
        <Tone>
          <HeroFrame
            content={{
              ...deckHero,
              deadline: undefined,
              title: v3Hero.titles[0],
              line: [...v3Hero.points],
              primaryCta: v3Hero.primaryCta,
              secondaryCta: v3Hero.secondaryCta,
              logosLabel: v3Hero.leaders.label,
            }}
            variant="deck"
            tone="dark"
          />
        </Tone>
        <Tone>
          <AdmissionVideo content={{ ...ugA_vision, ...v4_heads.vision }} id="vision" />
        </Tone>
        {/* 2 */}
        <Tone>
          <DeckFounders head={v4_heads.founders} feature={v4_founderFeature} avatars={v4_founderAvatars} />
        </Tone>
        {/* 3 */}
        <Tone>
          <BuiltCards content={{ ...v4_built, ...v4_heads.built }} variant="deck" hideSector phoneRows={2} statOnPhoto={false} />
        </Tone>
        {/* the careers: the main page's placement highlights, in place of /v4's bento */}
        <Tone green>
          <DeckOutcomes />
        </Tone>
        {/* 4: the six pillars on the main page's photo stage (DeckGlobalImmersion, a pillar a stop), with
            /v4's header */}
        <Tone>
          <DeckGlobalImmersion
            content={{ ...ugB_pillars, title: `${v4_heads.pillars.title}|${v4_heads.pillars.lead}` }}
            id="pillars"
          />
        </Tone>
        {/* 5 */}
        <ExtraMarksProvider marks={v4_marks} courses={false}>
          <Tone>
            <PeopleTabsSection groups={['faculty']} drift head={v4_heads.faculty} />
          </Tone>
        </ExtraMarksProvider>
        {/* 6 */}
        <Tone>
          <InnovationLabSection
            band={{ ...deckLab.band, ...v4_heads.lab }}
            ventures={deckLab.ugVentures.filter((v) => v.company !== 'NeoSapiens')}
            variant="deck"
            builtCards
          />
        </Tone>
        <ExtraMarksProvider marks={v4_marks} courses={false}>
          <Tone>
            <PeopleTabsSection
              groups={['investors', 'mentors']}
              id="mentors"
              label="Investors, founders and mentors"
              stack
              head={v4_heads.mentors}
            />
          </Tone>
        </ExtraMarksProvider>
        {/* 7: the five pillars on the main page's USP sections */}
        <Tone>
          <DeckUspHead content={v4_heads.usps} />
          <CurriculumRail
            sections={[
              {
                ...deckUsps.items[2],
                num: '01',
                line: undefined,
                node: (
                  <DeckUsp num="01" usp="03" label={deckUsps.items[2].label}>
                    <DeckImmersionsSection track={false} head={v4_heads.immersions} trips={v4_trips} />
                    <DeckGlobalImmersion content={{ ...ugC_global, ...v4_heads.global }} />
                  </DeckUsp>
                ),
              },
              {
                ...deckUsps.items[0],
                num: '02',
                line: undefined,
                node: (
                  <DeckUsp num="02" usp="01" label={deckUsps.items[0].label}>
                    <DeckBusinessSection content={{ ...v4_business, ...v4_heads.business }} carousel />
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
                    <DeckAiProductsSection built={v4_aiBuilt} content={{ ...deckAiProducts, ...v4_heads.ai }} />
                    <Curriculum part="ai" aiCarousel deck aiHead={v4_heads.aiTerms} />
                  </DeckUsp>
                ),
              },
              {
                ...deckUsps.items[3],
                num: '04',
                line: undefined,
                node: (
                  <DeckUsp num="04" label={deckUsps.items[3].label}>
                    <LiveProjectsSection logos={deckLiveLogos} head={v4_heads.live} />
                  </DeckUsp>
                ),
              },
              {
                ...deckUsps.items[4],
                num: '05',
                line: undefined,
                node: (
                  <DeckUsp num="05" label={deckUsps.items[4].label}>
                    <InternshipSection
                      stats={deckInternshipStats}
                      reels="framed"
                      head={{ ...ugC_intern.head, ...v4_heads.internship }}
                      people={v4_internPeople}
                    />
                  </DeckUsp>
                ),
              },
            ]}
          />
        </Tone>
        {/* 7b, 8, 9 */}
        <Tone>
          <CampusLifeSection head={v4_heads.campus} />
        </Tone>
        <Tone>
          <SuperMentorsSection head={v4_heads.sessions} />
        </Tone>
        <Tone>
          <DeckStoriesSection content={v4_heads.stories} />
        </Tone>
        {/* 10, 11 */}
        <Tone green>
          <AdmissionsV4 content={{ ...ugD_admissions, ...v4_heads.admissions }} parts="top" ctasId="waitlist" />
        </Tone>
        <Tone>
          <DeckFaqSection title={v4_heads.faq.title} sub={v4_heads.faq.sub} />
          <DeckCloseSection content={{ ...deckClose, ...v4_heads.close }} />
        </Tone>
      </main>
      <Tone>
        <DeckFooter />
      </Tone>
    </>
  );
}
