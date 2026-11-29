import { Admissions } from '@/sections/v3/Admissions';
import { Campus } from '@/sections/v3/Campus';
import { Careers } from '@/sections/v3/Careers';
import { Curriculum } from '@/sections/v3/Curriculum';
import { Faculty } from '@/sections/v3/Faculty';
import { Faq } from '@/sections/v3/Faq';
import { Footer } from '@/sections/v3/Footer';
import { Founders } from '@/sections/v3/Founders';
import { Glance } from '@/sections/v3/Glance';
import { Hero } from '@/sections/v3/Hero';
import { Lab } from '@/sections/v3/Lab';
import { Outcomes } from '@/sections/v3/Outcomes';
import { Pillars } from '@/sections/v3/Pillars';
import { Stories } from '@/sections/v3/Stories';
import { SuperMentors } from '@/sections/v3/SuperMentors';
import { Vision } from '@/sections/v3/Vision';
import { v3Nav } from '@/content/v3/nav';
import { V3Nav } from '@/sections/v3/system';

/**
 * /v3: the UG programme page on its own design system (src/sections/v3/system, README there). One dark
 * ground; Careers and Admissions on forest. The nav, then the sections in the spec's order, then the
 * footer (it carries the closing actions). Ids come from `V3_ID` (content/v3/types.ts).
 */
export default function V3Page() {
  return (
    <>
      <main data-page="v3" data-brand="ssb" data-theme="dark">
        <V3Nav
          links={[...v3Nav.bar]}
          menuLinks={[...v3Nav.menu]}
          applyHref={v3Nav.apply.href}
          applyLabel={v3Nav.apply.label}
          homeHref={v3Nav.homeHref}
        />
        <Hero />
        <Glance />
        <Vision />
        <Founders />
        <Outcomes />
        <Careers />
        <Pillars />
        <Curriculum />
        <Faculty />
        <Lab />
        <Campus />
        <SuperMentors />
        <Stories />
        <Admissions />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
