# /v3 design system

Calm, few, large enough, consistent. One way to do each thing. Import from `./system` (inside
`src/sections/v3/`) or `@/sections/v3/system`. Don't edit this folder; ask the lead.

## Nothing else (binding)

- **Interactions: only** the hero film, carousels (swipe, drag, scroll, two small arrows), video play on
  click, and one fade-up per header and per content block (built into `V3Section`). No scrubbed text, rise-over
  panels, stacking cards, drifting rows, parallax, custom cursors, magnetic buttons, counting numbers,
  progress lines, counters, tone blends. Nothing in `src/sections/v3/fx/`.
- **Nothing hidden**: no accordions, tabs, drawers, "see all", hover reveals. Collections are `V3Carousel`s.
- **Two content columns at most**, at every width.
- **Type: the roles below and nothing else.** No other sizes, no italics, min 12px.
- **Colour**: one green-black ground; `tone="forest"` only for Careers and Admissions. Use the semantic
  variables (`--v3-fg`, `--v3-fg-2`, `--v3-fg-3`, `--v3-line`, `--v3-accent`, `--v3-bg-2`), never literals.
- **Cards**: text never beside or over the media (the hero is the only exception). No borders, shadows or
  panels behind card text. No photo: a forest tile with the name in serif (`tile`), never a grey box.
- Plain CSS per section (`v3-<sec>-` prefix), transforms and opacity only, sized images, ≥44px tap
  targets, visible focus, reduced motion shows the final state.

## Type roles (classes)

| class            | role                                                  | size desktop / phone |
| ---------------- | ----------------------------------------------------- | -------------------- |
| `.v3-display`    | hero headline only (serif 300)                        | 56 / 34, lh 1.05     |
| `.v3-title`      | one per section (serif 350)                           | 44 / 28, lh 1.1      |
| `.v3-subtitle`   | curriculum chapter h3 (serif 350)                     | 32 / 24, lh 1.15     |
| `.v3-eyebrow`    | above every title; a card's tag (sans 500 caps, mint) | 12, tracking .1em    |
| `.v3-lead`       | one line under a title (sans, muted, ≤60ch)           | 18 / 16, lh 1.5      |
| `.v3-card-title` | card headings, step titles (sans 500, full ink)       | 18 / 17, lh 1.35     |
| `.v3-body`       | card text, answers (sans, muted)                      | 15, lh 1.55          |
| `.v3-figure`     | numbers only (serif 300); label under in Body         | 48 / 36, lh 1        |
| `.v3-meta`       | captions, school tags (sans, muted-2)                 | 13                   |

Helpers: `.v3-container` (1320px + gutter), `.v3-sr` (visually hidden). Spacing tokens `--v3-s-1…24`
(4 8 12 16 24 32 48 64 96), `--v3-gap` (24/16), `--v3-block-gap` (64/48, between blocks in a section),
`--v3-r-photo` 8px.

## The section template

`Eyebrow → Title → Lead` at the left (max 720px), arrows at the right bottom-aligned with the Lead; the
content 40px (phone 32px) below. Padding 96/64. No index numbers or label rows.

## Components

**`V3Section`** `{ id, eyebrow?, title?, lead?, controls?, tone?: 'ground'|'forest', panel?, pad?: 'default'|'compact'|'top'|'bottom'|'none', contained? = true, reveal? = true, as?, className?, children }`
Renders the header (title gets `id="${id}-title"` and labels the section) and the children in one
`V3Reveal`. `panel`: forest as a rounded panel inside the container instead of a full band.

```tsx
<V3Section
  id={V3_ID.founders}
  eyebrow="World-class faculty"
  title="Learn from founders, investors & top B-school professors"
  controls={<V3CarouselControls for="founders-row" />}
>
  <V3Carousel id="founders-row" label="Faculty founders" variant="people">
    …
  </V3Carousel>
</V3Section>
```

**`V3Head`** `{ eyebrow?, title?, lead?, controls?, size?: 'title'|'sub', as?, titleId?, flush?, reveal?, className? }`
The same header for a block inside a section: a chapter (`size="sub"`: h3, `.v3-subtitle`, 32px gap) or an
eyebrow-only label over a second carousel (24px gap).

```tsx
<V3Head eyebrow="Faculty" controls={<V3CarouselControls for="faculty-row" />} />
```

**`V3Card`** `{ title, image?, media?, tile?, logo?, logoAt?: 'top'|'eyebrow' = 'top', ratio?: '4/5'|'4/3'|'16/9'|'9/16'|'1/1'|'3/2' = '4/3', eyebrow?, body?, meta?, titleAs?, href?, external?, onPlay?, playLabel?, sizes?, priority?, className? }`
Media on top (`image` takes a content `V3Image`), then Logo → Eyebrow → Card title → Body → Meta. Ratios:
4:5 people, 4:3 stories and places, 16:9 videos, 9:16 reels. `tile` = forest tile with the name when
there's no photo; omit both for a text-only card. `onPlay` (client parents) makes the media a play button.

`logo` `{ src, width, height, name }` (type `V3CardLogo`): a company, school or venture mark, the first row
of the text block. 22px tall (20 phone), optically balanced by aspect ratio (square marks a little taller,
long wordmarks shorter, max 180px wide), monochrome off-white at 82%, left-aligned; `name` is the alt text.
`width`/`height` = the file's intrinsic size. `logoAt="eyebrow"` puts it at the start of the eyebrow line
instead (about 18px, a dot before the tag), for a row where only some cards have a logo, so the others
don't carry an empty row. **Logos instead of names**: where a card would write a
company/brand name and a transparent logo file exists in `public/`, pass `logo` and drop the written name
(from the eyebrow/body); keep the other words. Check it in the browser on the dark ground: a file with a
filled background turns into a white box (pick another file or skip the logo).

**Aligned rows (automatic):** in a `V3Carousel` the cards share one grid (CSS subgrid): the media are one
height (the row's tallest; mixed ratios crop) and the logo, eyebrow, title, body and meta rows each start
at one height across the cards; a card missing a field leaves its row empty. Nothing to opt into; it
applies when every item in the row is a `V3Card`. Don't restyle card parts' display, size or margins in
section CSS; the same field uses the same role everywhere (title `.v3-card-title`, text `.v3-body`,
captions `.v3-meta`, tags `.v3-eyebrow`).

```tsx
<V3Card image={p.image} ratio="4/5" title={p.name} body={p.role} />
<V3Card image={p.image} ratio="4/5" logo={p.logo} title={p.name} body={p.line} />
<V3Card image={s.image} logo={s.logo} logoAt="eyebrow" eyebrow="Scaler Innovation Lab" title="…" body="…" />
<V3Card image={s.image} tile="Dream Kit" eyebrow="Dream Kit · SSB" title="₹2 Cr toy brand" body="…" />
```

**`V3Carousel`** `{ label, id?, variant?: 'default'|'people'|'wide', className?, children }`
One row of cards: ~3.2 visible desktop / 2.2 tablet / 1.15 phone (`people`: ~4.2 / 3.2 / 1.15; `wide`:
~2.6 / 1.8 / 1.15, larger media for a photo-led row with several lines of text, or 16:9 stills); gap 24/16;
native scroll with snap, hidden scrollbar, mouse drag, arrow keys. Starts on the container's left edge,
bleeds off the right. Give it an `id` (`<section>-row`, never a section id) and put the arrows in the header.

**`V3CarouselControls`** `{ for, className? }` — the two 40px circular arrows for the carousel with that
`id`; disabled at the ends, hidden when the row doesn't overflow, hidden on phones (swipe).

**`V3Figures`** `{ items: { value, label, meta? }[], label?, className? }` — two columns (phones too), Figure
over Body (and `meta`, a tag such as "SST", in Meta under it), hairline above each. Never 3+ columns.

```tsx
<V3Figures items={[{ value: '₹44 LPA', label: 'Offered via PPO to an undergraduate · SST' }, …]} />
```

**`V3Logos`** `{ logos: { name, src, width, height }[], label, mode?: 'marquee'|'grid', duration? = 40, className? }`
Logos 32px tall (26 phone), balanced by aspect ratio, monochrome off-white at 80%. `width`/`height` = the
file's intrinsic size. Marquee pauses on hover; reduced motion wraps it static. Use transparent files (a
logo with a filled box turns into a white block).

**`V3Button`** `{ href?, variant?: 'primary'|'secondary'|'link', external?, type?, onClick?, aria-label?, className?, children }`
44px pill, 15px label. primary off-white; secondary hairline; link underlined. A 150ms colour change on
hover, nothing else. `v3ButtonClass(variant)` styles another element as one. `V3ArrowIcon` `{ dir? }`.

**`V3Reveal`** `{ as?, delay? (≤0.15s), id?, className?, children }` — the one entrance: fade up 12px, 0.5s,
ease-out, once, at 90% of the viewport. `V3Section` already wraps its header and content; add one only for a
further block (a curriculum chapter). CSS-first: the content is visible in the HTML and stays visible
unless the script arms it; it always ends fully visible (see "Entrances" below).

**`V3VideoDialog`** `{ open, onClose, label, src? | youtubeId?, poster?, shape?: 'landscape'|'portrait', caption? }`
The one player: a modal on a dark scrim, plays with sound; Esc, Close or the scrim call `onClose`.

```tsx
const [cur, setCur] = useState<Session | null>(null);
<V3Card image={s.thumb} ratio="16/9" title={s.name} body={s.role} onPlay={() => setCur(s)} />
<V3VideoDialog open={!!cur} onClose={() => setCur(null)} label={cur?.name ?? ''} youtubeId={cur?.youtubeId} />
```

**`V3PlayIcon`** — the 56px play mark (inside `V3Card` with `onPlay`; for custom media).

**`V3Nav`** `{ links, menuLinks?, applyHref, applyLabel?, homeHref? }` — page-level (page.tsx only).

**Entrances (reliability).** The HTML never hides anything. The only hidden state is an armed
`V3Reveal` (`data-v3-reveal=""`), and it can't stick: a block is armed only after hydration, only in a
visible tab, only with motion allowed and only when it starts below 90% of the viewport (unseen); a
block on screen or above it at that moment (first paint, an anchor in the URL, a restored scroll) is
left alone. An armed block shows as it crosses the line (IntersectionObserver whose root runs far above
and to the sides, so a block a jump or fast scroll carried past counts as entered) and is re-checked on
scroll end, resize, hash change, back/forward (`pageshow`, `popstate`) and the tab coming back. Where
scroll-driven animations exist, a CSS failsafe makes an armed block opaque once it reaches mid-viewport
or is scrolled past, whatever the script does. Don't build a section entrance of your own; if one more
block should fade, wrap it in `V3Reveal`.

Also exported: `prefersReduced()`, `useIsoLayoutEffect`, `V3Boot` (layout only).

## Page

`layout.tsx`: `.v3-root` (tokens, fonts, `V3Boot`). `page.tsx`: `V3Nav`, then Hero, Glance, Vision,
Founders, Outcomes, Careers, Curriculum, Faculty, Lab, Campus, SuperMentors, Stories, Admissions, Faq;
`Footer` after `main`. Ids: `V3_ID` in `src/content/v3/types.ts` (Glance owns `programme`, the nav's
"Programme").

## Deprecated — remove when unused

Kept only so old sections compile until their rewrite; don't use them in new code.

- `V3Section` props `label`, `index`, `aside`, `rule` (ignored); `tone="paper" | "paper-2"` (= ground).
- `V3Heading` `{ as, text, size?, tailBreak?, id?, className? }`: static heading on the roles (hero →
  display, h2 → title, h3 → subtitle); "Lead|Tail" tail in muted ink. No line reveal.
- `V3Media`: a plain framed photo; `reveal`, `parallax`, `cursor` ignored.
- `V3Count`: renders `value` as written.
- `V3Marquee`: the logo marquee's CSS for arbitrary nodes; use `V3Logos`.
- `V3Carousel` props `perView`, `perViewPhone` (honoured, prefer `variant`), `layout="split"` (renders a
  row), `asides` (each renders under its card), `caption`, `cursor`, `entrance` (ignored).
- `V3Button` props `size`, `magnetic`, `arrow`, `cursor` (ignored); `variant="ghost"` (= secondary);
  `V3ButtonInner` (renders its children).
- `V3Reveal` props `y`, `stagger`, `start` (ignored).
- `motion.ts`: `gsap`, `ScrollTrigger`, `SplitText`, `offsetPx`, `enterOnce`, `onV3Ready`, `isV3Ready`,
  `finePointer`, `v3Ease`, `v3Dur`, `V3_START`, `V3_MAX_STAGGER`, `V3_MAX_DELAY`.
- Classes: `.v3-t-hero|h2|h3|figure|figure-sm|lead|body|small|label`, `.v3-muted`, `.v3-accent`,
  `.v3-italic`, `.v3-measure`, `.v3-card-meta|text|foot`; tokens `--v3-t-hero|h2|h3|figure-sm|small|label`,
  `--v3-grad`, `--v3-grad-panel`, `--v3-ease-in-out`, `--v3-d-slow`.

Removed: V3Preloader, V3Cursor, V3Backdrop (tone-follow), V3Accordion, V3Tabs, V3Drawer, SplitText
heading reveals, the carousel's counter/progress/split layout, the magnetic and wipe buttons.
