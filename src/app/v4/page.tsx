import { Button } from '@kishanscaler/ssx-ui';
import {
  AirplaneTilt,
  ArrowUpRight,
  BookOpenText,
  Briefcase,
  Buildings,
  CalendarBlank,
  ChalkboardTeacher,
  Cpu,
  CurrencyInr,
  DownloadSimple,
  Factory,
  Flask,
  GlobeHemisphereEast,
  GraduationCap,
  Handshake,
  MapPin,
  Mountains,
  RocketLaunch,
  Storefront,
  Toolbox,
  UsersThree,
  VideoCamera,
} from '@phosphor-icons/react/ssr';
import type { Metadata } from 'next';
import {
  deckAiProducts,
  deckClose,
  deckInternshipStats,
  deckLab,
  deckLiveLogos,
  deckUsps,
} from '@/content/deck';
import { v3Hero } from '@/content/v3/hero';
import { ugA_vision, ugC_backing, ugC_global, ugC_intern, ugD_admissions } from '@/content/ug';
import {
  v4_built,
  v4_trips,
  v4_aiBuilt,
  v4_internPeople,
  v4_business,
  v4_deadline,
  v4_founderAvatars,
  v4_founderFeature,
  v4_glanceFacts,
  v4_heads,
  v4_marks,
  v4_pillarDetails,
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
import {
  DeckAiProductsSection,
  DeckBusinessFacts,
  DeckBusinessSection,
  DeckImmersionsSection,
  DeckStoriesSection,
  DeckUsp,
  DeckUspHead,
} from '@/sections/deck/DeckSections';
import { Curriculum, HomeNav, ScrollRefresh } from '@/sections/home/client';
import { heroFrame } from '@/content/home';
import { HeroFrameDeadline } from '@/sections/hero/frame/HeroFrame';
import { HeroFrameFlipLogos } from '@/sections/hero/frame/HeroFrameFlipLogos';
import { InnovationLabSection } from '@/sections/innovation-lab/InnovationLabSection';
import { InternshipSection } from '@/sections/internship/InternshipSection';
import { LiveProjectsSection } from '@/sections/live-projects/LiveProjectsSection';
import { ExtraMarksProvider } from '@/sections/people-tabs/marks-context';
import { PeopleTabsSection } from '@/sections/people-tabs/PeopleTabsSection';
import { CalmEntrance } from '@/sections/shared/CalmEntrance';
import { BottomNav } from '@/sections/site/BottomNav';
import { Tone } from '@/sections/tone/Tone';
import { Glance } from '@/sections/v3/Glance';
import { Hero } from '@/sections/v3/Hero';
import { Pillars } from '@/sections/v3/Pillars';
import { V3Boot } from '@/sections/v3/system/V3Boot';
import { CareersBento } from '@/sections/v4/careers/CareersBento';
import { LogoTicker } from '@/sections/v4/careers/LogoTicker';
import '../v6.css';
import '@/sections/deck/tokens.css';
import '@/sections/ug/ug-dark.css';
import '@/sections/ug/ug-slice-a.css';
import '@/sections/ug/ug-slice-b.css';
import '@/sections/ug/ug-slice-c.css';
import '@/sections/ug/ug-slice-d.css';
import '@/sections/v3/system/tokens.css';
import '@/sections/v3/system/reset.css';
import '@/sections/v3/system/primitives.css';
// last: v3's type and colours over V1's sections, scoped to .v4-root
import './v4.css';
// each stretch's own fixes, after the foundations: the first fold; vision to pillars; the curriculum and the
// lab; people to the footer
import './v4-fold.css';
import './v4-a.css';
import './v4-b.css';
import './v4-c.css';
import './v4-fix-a.css';
import './v4-fix-b.css';
import './v4-fix-c.css';
import './v4-fix-d.css';

export const metadata: Metadata = { title: 'UG Programme · Scaler School of Business (V4)' };

/**
 * V4: V1's page (src/app/page.tsx: the same sections, order, content, layout and cards), set in /v3's
 * design language: its two faces (Source Serif 4 for titles, the hero and figures; Schibsted Grotesk for
 * the rest), its type hierarchy and its colours (the green-black ground, forest bands, off-white inks,
 * mint accents), all in ./v4.css under .v4-root, so V1 is untouched. Taken whole from /v3: the first fold (its hero and glance) and the pillars of the programme (its cards and illustrations). Keep this file in step with V1's
 * page.tsx until V4 diverges on purpose.
 */
export default function UgV4Page() {
  return (
    <>
      <main
        data-page="v7"
        data-entrance="calm"
        data-brand="ssb"
        data-theme="dark"
        className="bg-page text-content"
      >
        <ScrollRefresh />
        <CalmEntrance />
        {/* the announcement bar over the navbar, as the SSB page has it (2026-11-30, the user's ask): the early
            bird's deadline with a live countdown; it sticks at the top and the navbar sits under it */}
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
        {/* 1: /v3's first fold as it is (2026-11-29, the user's ask): its hero (the film full-bleed, the
            headline, the leaders' logos and the backers on its bottom band) and, under it, its glance
            (4 years, Bangalore, only 100 seats), inside a /v3 root for its tokens */}
        <div
          className="v3-root v4-hero"
          data-v3-root=""
          data-brand="ssb"
          data-theme="dark"
          suppressHydrationWarning
        >
          <V3Boot />
          {/* V1's actions (ssx-ui buttons, V1's arrow and download icons) on /v3's copy and hrefs; the
              glance keeps its three facts only (the proof figures are in the careers band) */}
          <Hero
            note={
              <>
                <CalendarBlank aria-hidden="true" />
                Early bird intake closes 31 Dec 2026
              </>
            }
            leaders={
              <HeroFrameFlipLogos
                logos={heroFrame.flipLogos.map((l) => ({
                  ...l,
                  src: l.src.replace('/fold/', '/fold-white/'),
                }))}
                tiles={5}
                wave
              />
            }
            ctas={
              <>
                <Button asChild size="lg" variant="primary" className="v4-cta">
                  <a href={v3Hero.primaryCta.href}>
                    {v3Hero.primaryCta.label}
                    <ArrowUpRight weight="bold" aria-hidden="true" />
                  </a>
                </Button>
                <Button asChild size="lg" variant="secondary" className="v4-cta v4-cta-2">
                  <a href={v3Hero.secondaryCta.href}>
                    <DownloadSimple weight="bold" aria-hidden="true" />
                    {v3Hero.secondaryCta.label}
                  </a>
                </Button>
              </>
            }
          />
          <Glance
            proof={false}
            facts={v4_glanceFacts}
            icons={[
              <CalendarBlank key="years" />,
              <MapPin key="city" />,
              <UsersThree key="seats" />,
              <Handshake key="partners" />,
            ]}
          />
        </div>
        {/* the launch video on the /admission page's video band: the page's first green band */}
        <Tone>
          <AdmissionVideo content={{ ...ugA_vision, ...v4_heads.vision }} id="vision" />
        </Tone>
        {/* 2 */}
        <Tone>
          <DeckFounders head={v4_heads.founders} feature={v4_founderFeature} avatars={v4_founderAvatars} />
        </Tone>
        {/* 3 */}
        <Tone>
          <BuiltCards
            content={{ ...v4_built, ...v4_heads.built }}
            variant="deck"
            hideSector
            phoneRows={2}
            statOnPhoto={false}
          />
        </Tone>
        {/* the careers on the page's second green band (2026-11-27, the user's ask); the hero's two
            proof figures are among its figures now */}
        <Tone green>
          <CareersBento />
          <LogoTicker />
        </Tone>
        {/* 4: the six pillars, as /v3 builds them (its Pillars section, its system's tokens and its own
            illustrations), inside a /v3 root so its tokens apply */}
        <div
          className="v3-root v4-pillars"
          data-v3-root=""
          data-brand="ssb"
          data-theme="dark"
          suppressHydrationWarning
        >
          <V3Boot />
          <Pillars
            eyebrow="Programme"
            details={v4_pillarDetails}
            title={v4_heads.pillars.title}
            lead={v4_heads.pillars.lead}
            nav="dots"
            art="cut"
            pointIcons={[
              [<Briefcase key="a" />, <GraduationCap key="b" />, <UsersThree key="c" />],
              [<CurrencyInr key="a" />, <Flask key="b" />, <VideoCamera key="c" />],
              [<RocketLaunch key="a" />, <GlobeHemisphereEast key="b" />, <Handshake key="c" />],
              [<Cpu key="a" />, <ChalkboardTeacher key="b" />, <Toolbox key="c" />],
              [<AirplaneTilt key="a" />, <Factory key="b" />, <Mountains key="c" />],
              [<Buildings key="a" />, <Storefront key="b" />, <BookOpenText key="c" />],
            ]}
          />
        </div>
        {/* 5: the people cards with V4's extra company marks (Amazon, KPMG), so every card shows its
            company as a mark and its name, none as a wordmark tile */}
        <ExtraMarksProvider marks={v4_marks} courses={false}>
          <Tone>
            <PeopleTabsSection groups={['faculty']} drift head={v4_heads.faculty} />
          </Tone>
        </ExtraMarksProvider>
        {/* 6 */}
        {/* no photo mosaic: campus life plays the same moment below; the startups carry the proof */}
        <Tone>
          <InnovationLabSection
            band={{ ...deckLab.band, ...v4_heads.lab }}
            // without NeoSapiens's card (2026-12-02, the user's ask); the business cards still carry it
            ventures={deckLab.ugVentures.filter((v) => v.company !== 'NeoSapiens')}
            variant="deck"
            builtCards
          />
        </Tone>
        {/* the investors and mentors under the Innovation Lab (2026-11-29, the user's ask), with the same
            extra company marks as the faculty */}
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
        {/* 7 the five pillars, each on the main page's own USP sections as the main page renders them
            (2026-11-27, the user's correction: image-led, not text cards): the UG businesses, backing,
            AI builds and interns as the main page's photo cards; the global immersion its own section */}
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
                    {/* as the main page: the domestic immersions, then the global immersion's own section
                        (its photo stage and the destinations' rail) */}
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
                    <DeckAiProductsSection
                      built={v4_aiBuilt}
                      content={{ ...deckAiProducts, ...v4_heads.ai }}
                    />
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
        {/* the page's last green band: admissions, the FAQ and the closing band back on dark after it */}
        <Tone green>
          <AdmissionsV4
            content={{ ...ugD_admissions, ...v4_heads.admissions }}
            parts="top"
            ctasId="waitlist"
          />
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
