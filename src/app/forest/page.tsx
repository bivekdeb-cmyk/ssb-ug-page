import type { Metadata } from 'next';
import { alumni } from '@/content/alumni';
import { faqs as pgpFaqs } from '@/content/admissions';
import { deckFaqs, deckLab, deckPlacements, deckLiveLogos, deckLiveProjects, deckUsps } from '@/content/deck';
import {
  sb_admissions,
  sb_ai,
  sb_aiTerms,
  sb_backing,
  sb_bottomNav,
  sb_business,
  sb_close,
  sb_deadline,
  sb_founders,
  sb_global,
  sb_heads,
  sb_hero,
  sb_immersionFeature,
  sb_internHead,
  sb_internPeople,
  sb_internStats,
  sb_nav,
  sb_pillars,
  sb_pillarsHead,
  sb_trips,
} from '@/content/storyblok';
import { v4_built, v4_marks } from '@/content/v4';
import { v7_outcomes } from '@/content/v7';
import { v7c_aiBuilt } from '@/content/v7-curriculum';
import { SSB_FOOTER } from '@/sections/site/data';
import { SSB_JOURNEY } from '@/sections/curriculum/journey/ssb';
import { sb_aiTools, sb_facultyEdits, sb_founderEdits, sb_footer, sb_footerLine } from '@/content/storyblok';
import { v7_labVentures } from '@/content/v7-people';
import { AdmissionsV4 } from '@/sections/admissions/AdmissionsV4';
import { AlumniSection } from '@/sections/alumni/AlumniSection';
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
import '@/sections/ug/ug-dark.css';
import '../v6/v6.css';
import '../v6/v6-a.css';
import '../v6/v6-b.css';
import '../v6/v6-c.css';
import '../v6/v6-d.css';
import '../reviewed/reviewed.css';
// /v4's design system layer (its palette, type scale for web and mweb, CTA and carousel rules), scoped to .v4-root
import '../v4/v4.css';
// SSB UG (ssb-ug-ui dist/ug.css): UG Dark tokens and type by role
import './forest-theme.css';
import './storyblok.css';

export const metadata: Metadata = { title: 'UG Programme · Scaler School of Business (forest)' };

/** Career Journey: the alumni in Storyblok's order. */
const JOURNEY = ['Pranav Bagla', 'Suhaas Sastry', 'Aashish US', 'Uttara Nambiar', 'Sagnik Banerjee', 'Kritika Bhatia', 'Moh Agarwal', 'Bharath Ramesh'];
const journey = JOURNEY.map((n) => alumni.find((a) => a.name === n))
  .filter((a): a is (typeof alumni)[number] => !!a)
  .map((a) => (a.name === 'Suhaas Sastry' ? { ...a, company: { name: 'IdamTat Technologies' } } : a));

/** The FAQ in Storyblok's order and words. */
const q = (start: string) => deckFaqs.find((f) => f.question.startsWith(start));
const faqItems = [
  { question: 'When do internships start?', answer: pgpFaqs.find((f) => f.answer.startsWith('Short answer: no'))?.answer ?? '' },
  q('What does the admission process'),
  q('Do I need a coding background'),
  q('How many seats'),
  q('How long is the program'),
  q('Who can apply'),
].filter((f): f is NonNullable<typeof f> => !!f && !!f.answer);

/**
 * The UG Programme page, section for section as it is published on Storyblok (6 Dec 2026), built from the repo's
 * own sections. Only the theme (Forest) and the type (Source Serif 4 on titles) differ.
 */
export default function UgStoryblokPage() {
  return (
    <div className="v4-root v6-page reviewed-page sb-page">
      <main data-page="v7" data-entrance="calm" data-brand="ssb" data-theme="dark" className="bg-page text-content">
        <ScrollRefresh />
        <CalmEntrance />
        <HeroFrameDeadline deadline={sb_deadline} theme="page" />
        <HomeNav followTone pinned nav={sb_nav} />
        <BottomNav instant items={sb_bottomNav} />

        {/* first fold */}
        <Tone>
          <HeroFrame content={sb_hero} variant="deck" tone="dark" />
        </Tone>

        {/* 6 Pillars of the Program */}
        <Tone>
          <DeckBusinessFacts id="noticed" head={sb_pillarsHead} content={sb_pillars} />
        </Tone>

        {/* Founders on campus */}
        <Tone>
          <DeckFounders head={sb_founders.head} feature={sb_founders.feature} avatars={sb_founders.avatars} order={sb_founders.order} edits={sb_founderEdits} eagerPosters />
        </Tone>

        {/* Proven outcomes */}
        <Tone>
          <BuiltCards content={{ ...v4_built, ...sb_heads.built }} variant="deck" hideSector phoneRows={2} statOnPhoto={false} />
        </Tone>

        {/* Faculty */}
        <ExtraMarksProvider marks={v4_marks} courses>
          <Tone>
            <PeopleTabsSection groups={['faculty']} drift head={sb_heads.faculty} edits={sb_facultyEdits} />
          </Tone>
        </ExtraMarksProvider>

        {/* Curriculum: 01 businesses, 02 immersions, 03 live projects, 04 AI, 05 internships */}
        <Tone>
          <DeckUspHead content={sb_heads.usps} />
          <CurriculumRail
            sections={[
              {
                ...deckUsps.items[0],
                label: 'Build 4 real businesses',
                num: '01',
                line: undefined,
                node: (
                  <DeckUsp num="01" usp="01" label="Build 4 real businesses">
                    <DeckBusinessSection content={sb_business} carousel />
                    <DeckBusinessFacts content={sb_backing} />
                  </DeckUsp>
                ),
              },
              {
                ...deckUsps.items[2],
                label: 'Go on industry immersions',
                num: '02',
                line: undefined,
                node: (
                  <DeckUsp num="02" usp="03" label="Go on industry immersions">
                    <DeckImmersionsSection track={false} head={{ ...sb_heads.immersions, trips: sb_immersionFeature } as typeof sb_heads.immersions} trips={sb_trips} />
                    <DeckGlobalImmersion content={sb_global} />
                  </DeckUsp>
                ),
              },
              {
                ...deckUsps.items[3],
                label: 'Live consulting projects',
                num: '03',
                line: undefined,
                node: (
                  <DeckUsp num="03" usp="04" label="Live consulting projects">
                    <LiveProjectsSection logos={deckLiveLogos} content={{ ...deckLiveProjects, ...sb_heads.live, eyebrow: '', chips: [], projects: deckLiveProjects.projects.map((p) => ({ ...p, image: p.image.replace(/^\/live-projects\//, '').replace(/\.jpg$/, '') })) }} />
                  </DeckUsp>
                ),
              },
              {
                ...deckUsps.items[1],
                label: 'Ship 4+ AI products',
                num: '04',
                line: undefined,
                node: (
                  <DeckUsp num="04" usp="02" label="Ship 4+ AI products">
                    <DeckAiProductsSection content={sb_ai} parts="intro" />
                    <Curriculum part="ai" aiCarousel deck aiHead={{ ...sb_aiTerms, terms: SSB_JOURNEY.ai!.terms.map((t) => ({ ...t, tools: sb_aiTools[t.term] ?? t.tools })) } as typeof sb_aiTerms} />
                    <DeckAiProductsSection built={v7c_aiBuilt} content={sb_ai} parts="products" />
                  </DeckUsp>
                ),
              },
              {
                ...deckUsps.items[4],
                label: 'Internships',
                num: '05',
                line: undefined,
                node: (
                  <DeckUsp num="05" label="Internships">
                    <InternshipSection stats={sb_internStats} reels={false} functions={false} companies={false} head={sb_internHead} people={sb_internPeople} />
                  </DeckUsp>
                ),
              },
            ]}
          />
        </Tone>

        {/* Startup ecosystem */}
        <Tone>
          <InnovationLabSection band={{ ...deckLab.band, ...sb_heads.lab }} ventures={v7_labVentures} variant="deck" builtCards />
        </Tone>

        {/* On campus: investors and founders */}
        <ExtraMarksProvider marks={v4_marks} courses={false}>
          <Tone>
            <PeopleTabsSection groups={['investors']} id="investors" label="Investors and founders" stack head={sb_heads.investors} />
          </Tone>
        </ExtraMarksProvider>

        {/* Super Mentor Sessions */}
        <Tone>
          <SuperMentorsSection head={sb_heads.sessions} />
        </Tone>

        {/* Proven placement success, then the career journeys */}
        <Tone>
          <div className="rv-careers">
            <DeckOutcomes content={v7_outcomes} sub={v7_outcomes.sub} ticker label="Scaler schools stats" recruitersTitle={deckPlacements.recruitersTitle} />
          </div>
          <div className="sb-journey">
            <AlumniSection people={journey} eyebrow="" title="Career Journey:" sub="" />
          </div>
        </Tone>

        {/* Campus */}
        <Tone>
          <CampusLifeSection head={sb_heads.campus} />
        </Tone>

        {/* Supported by */}
        <ExtraMarksProvider marks={v4_marks} courses={false}>
          <Tone>
            <PeopleTabsSection groups={['mentors']} id="mentors" label="Supported by" stack head={sb_heads.supporters} />
          </Tone>
        </ExtraMarksProvider>

        {/* Admissions (on the page's dark ground, as Storyblok) */}
        <Tone>
          <AdmissionsV4 content={sb_admissions as never} parts="top" ctasId="apply" />
        </Tone>

        {/* FAQ, then the closing band */}
        <Tone>
          <DeckFaqSection items={faqItems} />
          <DeckCloseSection content={sb_close} />
        </Tone>
      </main>
      <Tone>
        <DeckFooter content={{ ...SSB_FOOTER, ...sb_footer }} line={sb_footerLine} />
      </Tone>
    </div>
  );
}
