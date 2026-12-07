import { Button } from '@kishanscaler/ssx-ui';
import {
  ArrowUpRight,
  CalendarBlank,
  DownloadSimple,
  Handshake,
  MapPin,
  UsersThree,
} from '@phosphor-icons/react/ssr';
import { heroFrame } from '@/content/home';
import { v3Hero } from '@/content/v3/hero';
import { sb_v4Pillars } from '@/content/storyblok';
import { v4_glanceFacts } from '@/content/v4';
import { HeroFrameFlipLogos } from '@/sections/hero/frame/HeroFrameFlipLogos';
import { Glance } from '@/sections/v3/Glance';
import { Hero } from '@/sections/v3/Hero';
import { Pillars } from '@/sections/v3/Pillars';
import { V3Boot } from '@/sections/v3/system/V3Boot';
import '@/sections/v3/system/tokens.css';
import '@/sections/v3/system/reset.css';
import '@/sections/v3/system/primitives.css';
import '../v4/v4-fold.css';
import './v4-blocks.css';

/**
 * /v4's first fold and its pillars of the programme, on the forest page (2026-12-07, the user's ask: "the
 * hero section and the highlights of the program exactly like the V4 design, web and mweb, the logos
 * white"). The same markup and props as src/app/v4/page.tsx, inside a /v3 root for its tokens; the CSS
 * that /v4 spreads over its fix sheets for these two blocks is copied into ./v4-blocks.css, so /v4 itself
 * is untouched. Keep both in step with /v4.
 */
export function V4Hero() {
  return (
    <div
      className="v3-root v4-hero"
      data-v3-root=""
      data-brand="ssb"
      data-theme="dark"
      suppressHydrationWarning
    >
      <V3Boot />
      <Hero
        note={
          <>
            <CalendarBlank aria-hidden="true" />
            Early bird intake closes 31 Dec 2026
          </>
        }
        leaders={
          <HeroFrameFlipLogos
            // the leaders' marks in white on the forest tiles (public/logos/fold-white/), as /v4
            logos={heroFrame.flipLogos.map((l) => ({ ...l, src: l.src.replace('/fold/', '/fold-white/') }))}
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
  );
}

export function V4Pillars() {
  // /v4's card design with Storyblok's copy and photos (content/storyblok.ts sb_v4Pillars), the logos or
  // chips at each card's foot
  return (
    <div
      className="v3-root v4-pillars"
      data-v3-root=""
      data-brand="ssb"
      data-theme="dark"
      suppressHydrationWarning
    >
      <V3Boot />
      <Pillars
        eyebrow={sb_v4Pillars.eyebrow}
        title={sb_v4Pillars.title}
        lead={sb_v4Pillars.lead}
        items={sb_v4Pillars.items}
        details={sb_v4Pillars.details}
        nav="dots"
        numbers={false}
      />
    </div>
  );
}
