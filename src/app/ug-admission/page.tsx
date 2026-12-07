import type { Metadata } from 'next';
import { Source_Serif_4 } from 'next/font/google';
import {
  ugAdmissionCallback,
  ugAdmissionDeadline,
  ugAdmissionFaqs,
  ugAdmissionFees,
  ugAdmissionNav,
  ugAdmissionScholarships,
  ugAdmissionSteps,
  ugAdmissionStepsHead,
  ugAdmissionTop,
} from '@/content/ug-admission';
import { AdmissionFees } from '@/sections/admission/AdmissionFees';
import { AdmissionTimeline } from '@/sections/admission/AdmissionTimeline';
import { AdmissionTop } from '@/sections/admission/AdmissionTop';
import { AdmissionsV4 } from '@/sections/admissions/AdmissionsV4';
import { DeckCloseSection, DeckFaqSection } from '@/sections/deck/DeckFinale';
import { DeckFooter } from '@/sections/deck/DeckFooter';
import { HeroFrameDeadline } from '@/sections/hero/frame/HeroFrame';
import { HomeNav, ScrollRefresh } from '@/sections/home/client';
import { CalmEntrance } from '@/sections/shared/CalmEntrance';
import { BottomNav } from '@/sections/site/BottomNav';
import { Tone } from '@/sections/tone/Tone';
import '@/sections/deck/tokens.css';
import './ug-admission.css';

// Storyblok's title face (its `sx-serif`: Source Serif 4, variable weight), for this page's section titles
const serif = Source_Serif_4({ subsets: ['latin', 'latin-ext'], variable: '--ug-font-serif', display: 'swap', preload: false });

export const metadata: Metadata = {
  title: 'Admissions & Fees | Scaler School of Business',
  description:
    'Scaler School of Business UG admissions: key dates and fees, the six-step admission process, scholarships and FAQs.',
};

/**
 * /ug-admission (2026-12-07): the UG admission page as built in Storyblok
 * (ssx.storyblok.sclr.ac/school-of-business/ug-admission/), on /admission's sections with the UG copy
 * and pictures (src/content/ug-admission.ts). Storyblok's order, every section dark, the first fold on
 * the forest green: the dates and fees > the six steps > "Important dates" > scholarships > FAQ > the
 * callback band > footer. No video and no financing section, as on Storyblok.
 */
export default function UgAdmissionPage() {
  // `data-palette="forest"`: Storyblok's green-black dark palette, for this page only (ug-admission.css)
  return (
    <div data-palette="forest" className={serif.variable}>
      <main
        data-page="v7"
        data-entrance="calm"
        data-brand="ssb"
        data-theme="dark"
        className="bg-page text-content"
      >
        <ScrollRefresh />
        <CalmEntrance />
        <HeroFrameDeadline deadline={ugAdmissionDeadline} theme="dark" />
        <HomeNav light followTone pinned />
        <BottomNav instant hero="#adm-top" items={ugAdmissionNav} />
        <Tone dark green>
          <AdmissionTop content={ugAdmissionTop} />
        </Tone>
        <Tone dark>
          <AdmissionTimeline head={ugAdmissionStepsHead} steps={ugAdmissionSteps} />
        </Tone>
        <Tone dark>
          <AdmissionFees content={ugAdmissionFees} id="dates" />
        </Tone>
        <Tone dark>
          <AdmissionsV4 content={ugAdmissionScholarships} parts="scholarships" backers={false} />
        </Tone>
        <Tone dark>
          <DeckFaqSection
            items={ugAdmissionFaqs}
            title="Questions, answered.|Before you apply."
            sub="What applicants ask most about the process, fees and scholarships."
          />
        </Tone>
        <Tone dark>
          <DeckCloseSection content={ugAdmissionCallback} id="callback" />
        </Tone>
      </main>
      <Tone dark>
        <DeckFooter />
      </Tone>
    </div>
  );
}
