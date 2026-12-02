import type { Metadata } from 'next';
import { placements } from '@/content/placements';
import { deckClose, deckHero, deckLab, deckLiveLogos, deckUsps } from '@/content/deck';
import { ugC_global, ugC_intern } from '@/content/ug';
import { v3Hero } from '@/content/v3/hero';
import { v4_built, v4_deadline, v4_marks, v4_trips } from '@/content/v4';
import {
  v7_admissions,
  v7_faqs,
  v7_heads,
  v7_heroFacts,
  v7_internHead,
  v7_internStats,
  v7_nav,
  v7_outcomes,
  v7_pillars,
} from '@/content/v7';
import { v7c_ai, v7c_aiBuilt, v7c_business } from '@/content/v7-curriculum';
import { v7_founderAvatars, v7_founderFeature, v7_founderOrder, v7_labVentures } from '@/content/v7-people';
import { AdmissionsV4 } from '@/sections/admissions/AdmissionsV4';
import { BuiltCards } from '@/sections/built/BuiltCards';
import { CampusLifeSection } from '@/sections/community/CommunitySections';
import { CurriculumRail } from '@/sections/curriculum/CurriculumRail';
import { DeckCloseSection, DeckFaqSection } from '@/sections/deck/DeckFinale';
import { DeckFooter } from '@/sections/deck/DeckFooter';
import { DeckFounders } from '@/sections/deck/DeckFounders';
import { DeckGlobalImmersion } from '@/sections/deck/DeckGlobalImmersion';
import { DeckOutcomes } from '@/sections/deck/DeckOutcomes';
import {
  DeckAiProductsSection,
  DeckBusinessSection,
  DeckImmersionsSection,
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
// /v6's dark-theme fixes, as they are (the layout wraps the page in .v6-page so they apply)
import '../v6/v6.css';
import '../v6/v6-a.css';
import '../v6/v6-b.css';
import '../v6/v6-c.css';
import '../v6/v6-d.css';
import './reviewed.css';

export const metadata: Metadata = { title: 'UG Programme · Scaler School of Business (reviewed)' };

/**
 * /reviewed (2026-12-02, the user's asks; was /v7): /v6 (the UG page on the SSB main page's own sections, dark) with the team's
 * review of /v6 applied, content-level changes only. /v6 stays as it was for comparison; this page has no variant switch. Shared copy is
 * content/v4.ts; its own changes are content/v7*.ts (the page's first name); the dark-theme fixes are /v6's.
 *
 * The team's review (2026-12-02): the order is hero > pillars > founders > startup outcomes > faculty >
 * curriculum > Innovation Lab > founders & investors > careers > campus > supporters > admissions > FAQ. The
 * launch film, super mentors and student voices are gone; the curriculum's internships chapter moved into the
 * careers, without the student testimonials. Content-level changes only: every section renders as it does
 * on the main page (pictures still to come are the "photo to come" placeholder).
 */
export default function UgReviewedPage() {
  return (
    <>
      <main data-page="v7" data-entrance="calm" data-brand="ssb" data-theme="dark" className="bg-page text-content">
        <ScrollRefresh />
        <CalmEntrance />
        <HeroFrameDeadline deadline={v4_deadline} />
        <HomeNav followTone pinned nav={v7_nav} />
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
        {/* 1: the main page's hero, on /v4's headline, pills and actions; the facts are the review's three */}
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
              facts: v7_heroFacts,
            }}
            variant="deck"
            tone="dark"
          />
        </Tone>
        {/* 2: the six pillars on the main page's photo stage (DeckGlobalImmersion, a pillar a stop) */}
        <Tone>
          <DeckGlobalImmersion content={v7_pillars} id="pillars" />
        </Tone>
        {/* 3 */}
        <Tone>
          <DeckFounders
            head={v7_heads.founders}
            feature={v7_founderFeature}
            avatars={v7_founderAvatars}
            order={v7_founderOrder}
            eagerPosters
          />
        </Tone>
        {/* 4 */}
        <Tone>
          <BuiltCards content={{ ...v4_built, ...v7_heads.built }} variant="deck" hideSector phoneRows={2} statOnPhoto={false} />
        </Tone>
        {/* 5 */}
        <ExtraMarksProvider marks={v4_marks} courses={false}>
          <Tone>
            <PeopleTabsSection groups={['faculty']} drift head={v7_heads.faculty} />
          </Tone>
        </ExtraMarksProvider>
        {/* 6: the curriculum on the main page's rail, led by the businesses (the review: "lead with building
            businesses"); the internships chapter moved into the careers */}
        <Tone>
          <DeckUspHead content={v7_heads.usps} />
          <CurriculumRail
            sections={[
              {
                ...deckUsps.items[0],
                num: '01',
                line: undefined,
                node: (
                  <DeckUsp num="01" usp="01" label={deckUsps.items[0].label}>
                    <DeckBusinessSection content={v7c_business} carousel />
                  </DeckUsp>
                ),
              },
              {
                ...deckUsps.items[3],
                num: '02',
                line: undefined,
                node: (
                  <DeckUsp num="02" usp="04" label={deckUsps.items[3].label}>
                    <LiveProjectsSection logos={deckLiveLogos} head={v7_heads.live} />
                  </DeckUsp>
                ),
              },
              {
                ...deckUsps.items[1],
                num: '03',
                line: undefined,
                node: (
                  <DeckUsp num="03" usp="02" label={deckUsps.items[1].label}>
                    {/* the review's order: the header and tools, "Term by term", then the 4 products and
                        "Built with AI" */}
                    <DeckAiProductsSection content={v7c_ai} parts="intro" />
                    <Curriculum part="ai" aiCarousel deck aiHead={v7_heads.aiTerms} />
                    <DeckAiProductsSection built={v7c_aiBuilt} content={v7c_ai} parts="products" />
                  </DeckUsp>
                ),
              },
              {
                ...deckUsps.items[2],
                num: '04',
                line: undefined,
                node: (
                  <DeckUsp num="04" usp="03" label={deckUsps.items[2].label}>
                    <DeckImmersionsSection track={false} head={v7_heads.immersions} trips={v4_trips} />
                    <DeckGlobalImmersion content={{ ...ugC_global, ...v7_heads.global }} />
                  </DeckUsp>
                ),
              },
            ]}
          />
        </Tone>
        {/* 7 */}
        <Tone>
          <InnovationLabSection
            band={{ ...deckLab.band, ...v7_heads.lab }}
            ventures={v7_labVentures}
            variant="deck"
            builtCards
          />
        </Tone>
        {/* 8: the investors and founders on their own (the mentors are lower, as "Supported by") */}
        <ExtraMarksProvider marks={v4_marks} courses={false}>
          <Tone>
            <PeopleTabsSection
              groups={['investors']}
              id="investors"
              label="Founders and investors"
              stack
              head={v7_heads.investors}
            />
          </Tone>
        </ExtraMarksProvider>
        {/* 9: the placements, then the internships' figures and where students intern (no testimonials) */}
        {/* the careers card the user sent (2026-12-02): the dark ground, the "Scaler schools stats" strip over
            the six figures and the placement report (./reviewed.css) */}
        <Tone>
          <div className="rv-careers">
            <DeckOutcomes
              content={v7_outcomes}
              sub={v7_outcomes.sub}
              ticker
              label="Scaler schools stats"
              recruitersTitle={placements.recruitersTitle}
            />
          </div>
        </Tone>
        <Tone>
          <InternshipSection
            stats={v7_internStats}
            reels={false}
            head={{ ...ugC_intern.head, ...v7_internHead }}
          />
        </Tone>
        {/* 10 */}
        <Tone>
          <CampusLifeSection head={v7_heads.campus} />
        </Tone>
        {/* the mentors, as "Supported by" */}
        <ExtraMarksProvider marks={v4_marks} courses={false}>
          <Tone>
            <PeopleTabsSection
              groups={['mentors']}
              id="supporters"
              label="Supported by"
              stack
              head={v7_heads.supporters}
            />
          </Tone>
        </ExtraMarksProvider>
        {/* 11, 12 */}
        <Tone green>
          <AdmissionsV4 content={{ ...v7_admissions, ...v7_heads.admissions }} parts="top" ctasId="waitlist" />
        </Tone>
        <Tone>
          <DeckFaqSection items={v7_faqs} title={v7_heads.faq.title} sub={v7_heads.faq.sub} />
          <DeckCloseSection content={{ ...deckClose, ...v7_heads.close }} />
        </Tone>
      </main>
      <Tone>
        <DeckFooter />
      </Tone>
    </>
  );
}
