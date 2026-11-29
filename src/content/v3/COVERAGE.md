# /v3 copy coverage

Every piece of copy V1 (`/`, `src/app/page.tsx`) renders and every item in the stakeholders' copy deck
("SSB UG: Website copy", Nov 2026), mapped to its key in `src/content/v3/`. "Deck" = the copy deck;
"V1" = what the live `/` renders with its props. `[x]` = carried over (edited for tone, facts unchanged).

Conventions: titles are `"Lead.|Tail."`; card copy has no closing full stop; `image: null` = no photo in
the repo (V1 used an Unsplash stand-in there, which /v3 may not use); `PLACEHOLDER` / `DRAFT` / `TO CONFIRM`
comments are kept from the sources.

## 01 Hero (`hero.ts`, `v3Hero`)

- [x] Deck headline options 1–3 / V1 `heroTitles` → `titles[0..2].deck` (verbatim) + `.title` (pipe form)
- [x] Eyebrow "UG Programme" → `label`
- [x] Pills (Learn by building businesses, Taught by CXOs & Founders, AI proof curriculum) → `pills`, also as one sentence in `lede`
- [x] CTAs "Join the early waitlist", "Download Brochure" → `primaryCta`, `secondaryCta`
- [x] Boxes: 4 years / incl. internship & study abroad; Bangalore / new-age campus at India's Silicon Valley; Only 100 seats / highly talented peers (+ V1's labels Duration, Campus, Cohort) → `facts`
- [x] "Built by 100+ Industry leaders from [logos]" + V1's ten flip logos → `leaders.label`, `leaders.logos`
- [x] "Backed by Sequoia, Tiger Global, Lightrock [logos]" → `backers` (names as type: no Tiger Global logo in the repo)
- [x] Proof bar: 44 LPA, ₹X Cr+ (PLACEHOLDER, `show: false`), 12+, 1,200+ → `proof` (and in `v3Careers.figures[].proof`)
- [x] Full-bleed live video (deck) / V1 `/media/hero-film.mp4` → `video` (PLACEHOLDER: the deck's film is to come)

## 02 Vision (`vision.ts`, `v3Vision`)

- [x] Deck "Vision behind the programme [Launch video]" / V1 eyebrow, title, CTA, YouTube id, poster → `label`, `title`, `cta`, `video` (PLACEHOLDER video and poster)
- `lede` is DRAFT (no claim; the deck gives none)

## 03 Founders (`founders.ts`, `v3Founders`)

- [x] Deck Section 2 heading ("world class faculty: founders, investors & top b-school professors") / V1 HEAD → `label`, `title`, `lede`
- [x] Anupam Mittal, Shantanu Deshpande, Kiran Shah, Ashneer Grover, Ankur Warikoo (deck's marquee) / V1 cards: credential, title, line, avatar, clip/YouTube/photo, Ashneer's photo credit → `people[]`
- Kiran Shah's and Ashneer Grover's copy and Ashneer's photo are PLACEHOLDER (kept)

## 04 Outcomes (`outcomes.ts`, `v3Outcomes`)

- [x] Eyebrow "Our proven outcomes · Scaler's legacy of 11+ years in education" → `label` + `legacy`
- [x] Headline (both halves) → `title`; "before 20" → `lede`, `rowLabel`
- [x] Bottom line "Your first business starts in Year 1." → `bottomLine` (also `v3Close.title`)
- [x] All 14 stories (deck kicker, overlay, description; V1 figure + label, photo): San Francisco/Naga Chaitanya, NeoSapiens, Dream Kit, Percevia, Apple/Krishna, Singapore/Sourashish, Gredo, Antimattr, Trackaroo, Fam ([Name] PLACEHOLDER), Avendus/Pranav Bagla, Chaubaraa, Voice AI ([Name] PLACEHOLDER), Onlyfeet → `stories[]`

## 05 Careers (`careers.ts`, `v3Careers`)

- [x] "Stellar Career Prospects" + subhead → `title`, `lede`
- [x] Tall tile ₹44 LPA (+ "Student photo + Watch Video", PLACEHOLDER) → `figures[0]`, `ppoStory`
- [x] Small tiles ₹20.4L, 100%, ₹2L/month, ₹30.7L, 12+ (with flags) and their SST / SSB PGP tags → `figures[1..5]`, `globalPlaces`
- [x] V1's 1,200+ hiring partners → `figures[6]`
- [x] Wide tile: "SSB's founding cohort tripled its pay", "3.2x average salary hike, featured in The Times of India", SSB PGP, cohort photo → `press`
- [x] V1 ticker "Placement highlights" → `ticker`; V1 press CTA "Download Brochure" → `press.cta`
- [x] Part 3 "Our recruiter network: Startups, MNCs & AI companies" + V1's 31 logos and "Companies that have visited SSB" → `recruiters`

## 06 Pillars (`pillars.ts`, `v3Pillars`)

- [x] "Pillars of the programme" → `label`; "Graduate with 3 career pathways" + subhead → `title`, `lede`; V1 rail label → `railLabel`
- [x] Six pillars: each deck title, line and three points (one lifted into `figure`, as V1) + V1's short name, chip number and photo → `items[]`

## 07 Faculty (`faculty.ts`, `v3Faculty`)

- [x] V1 faculty tab header (eyebrow, title, sub) → `label`, `title`, `lede`
- [x] V1's 33 faculty with portraits: name, role, course, photo, company logo/mark → `people[]`
- [x] Pillar 01 points "Professors from Stanford, Oxford, IIM & ISB", "Curriculum built by Founders, CXOs & Industry leaders" → `note` (and `v3Pillars.items[0].points`)

## 08 Mentors (`mentors.ts`, `v3Mentors`)

- [x] V1 section label "Investors, founders and mentors" → `label`, `tabsLabel`
- [x] Investors & Founders tab: eyebrow "On campus", title, sub, nine people → `groups[0]`
- [x] Mentors tab: eyebrow, title, sub, five people with their brand plates → `groups[1]`
- `title` / `lede` of the section are new framing lines (no new facts) over the two tabs' own headers

## 09 Innovation Lab (`lab.ts`, `v3Lab`)

- [x] V1 band: eyebrow, title, line, five figures (10+, ₹10Cr+, $1B+, 100+, $2M+), five photos → `label`, `title`, `lede`, `figures`, `photos`
- [x] V1 turn "Network with industry leaders / incubated in our startup ecosystem." + row label → `ventures.title`, `.accent`, `.label`
- [x] Seven ventures (Gahan AI, Maximem, xSpecies AI, Handa Uncle, Lemnisca Bio Tech, Antimattr, NeoSapiens with the Shark Tank frame, deck's ask) → `ventures.items[]`

## 10 Curriculum (`curriculum.ts`, `v3Curriculum`)

- [x] V1 `DeckUspHead` (Curriculum, "Five pillars, four years.|All of them by doing.", sub) → `label`, `title`, `lede`
- [x] V1 rail labels and the deck's per-pillar headlines → `rail[]`
- 01 Immersions (deck Pillar 3) → `chapters.immersions`
  - [x] Eyebrow, headline, subhead, chips (6+, 2, 1 every term) → `label`, `title`, `lede`, `chips`
  - [x] "Global Immersions · ~1 week, in Years 2 and 3", four cities (theme, place, year, line) → `global`
  - [x] "Learn on the ground, across India", V1's feature (label, line, farm photo), six terms (name, line, logos) → `domestic`
- 02 Businesses (deck Pillar 1) → `chapters.business`
  - [x] Eyebrow, headline (+ V1 tail "Real customers, real revenue."), chip strip → `label`, `title`, `chips`
  - [x] The 4 businesses (2×2) → `businesses`
  - [x] "Built by Scaler students", eight ventures (deck order) + V1 sub (DRAFT) → `built`
  - [x] V1 "Backed at every step" (the chips as cards; the fund's line and steps DRAFT) → `backing`
- 03 AI (deck Pillar 2) → `chapters.ai`
  - [x] Eyebrow, headline, subhead, chip strip → `label`, `title`, `lede`, `chips`
  - [x] Logo strip (9 tools + "+21") → `tools`
  - [x] V1's three steps (tools, mentors Arvind N / Varun Mohan / Yash Kumar, figures 4+ and 3) → `steps`
  - [x] "The 4 products you'll ship" (PLACEHOLDER mockups) → `products`
  - [x] "Your AI journey", Terms 1–6 and Year 4 (lines DRAFT, tools PLACEHOLDER split) → `journey`
  - [x] "Built with AI at Scaler", six items + V1 sub (DRAFT) → `built`
- 04 Live projects (deck Pillar 4) → `chapters.projects`
  - [x] Eyebrow, headline, subhead, chips → `label`, `title`, `lede`, `chips`
  - [x] Six project cards (tag, brand, brief, logo, photo) incl. "Your family's business" → `items`
- 05 Internships (deck Pillar 5) → `chapters.internships`
  - [x] Eyebrow, "Every student interns." (+ V1 tail and sub) → `label`, `title`, `lede`
  - [x] Five stat cards → `stats`
  - [x] V1 roles line → `roles`
  - [x] "Where Scaler students intern", nine cards + V1 sub (DRAFT) → `people`
  - [x] V1 "Our learners are now creating impact at", 24 logos → `companies`

## 11 Campus (`campus.ts`, `v3Campus`)

- [x] V1 eyebrow, title, sub; deck "Campus life and peer group", "snapshots … from SST & SSB cultural events", "Campus view" → `label`, `title`, `lede`, `tabs`
- [x] Campus mosaic (feature + four) and five gallery tabs with captions → `tabs[]`
- [x] "Follow us on" + two Instagram accounts → `follow`
- [x] "Student clubs, by SSB students." + Marketing and Consulting clubs → `clubs`

## 12 Super mentors (`superMentors.ts`, `v3SuperMentors`)

- [x] V1 eyebrow, title, sub; deck "Super Mentor sessions & Events at Scaler" → `label`, `title`, `lede`
- [x] Four sessions (Rajan Anandan, Jacob Singh, Rahul Chari, Yash Kumar): role, line, video, thumb, logo → `sessions[]`

## 13 Stories (`stories.ts`, `v3Stories`)

- [x] V1 `DeckStoriesSection` eyebrow, title, sub; deck "Hear from our students from the Scaler ecosystem" → `label`, `title`, `lede`
- [x] V1 internship heading "Student testimonials. In their own words." → `title` tail, `rowLabel`
- [x] Five reels (Akarsh, Yukthi, Moh, Ayush, Yash): line, cover, clip → `reels[]` (PLACEHOLDER: SSB's, until SST's are picked)

## 14 Admissions (`admissions.ts`, `v3Admissions`)

- [x] Section heading "Eligibility, Admission process, fee, scholarships" → `title`; V1 lede → `lede`
- [x] Education; Profile-Based Evaluation → `eligibility.items`
- [x] Steps 1–5 → `process.steps`
- [x] "Join the early waitlist" (V1, id `waitlist`) → `apply`, `ctasId`
- [x] "For more info about fees & scholarships (Link to Admission & Fees page)" → `feesLink` (PLACEHOLDER href)
- [x] `admissionsUg.brochure` (not rendered on V1) → `brochure`

## 15 FAQ (`faq.ts`, `v3Faq`)

- [x] V1 eyebrow "FAQ", title, sub → `label`, `title`, `lede`
- [x] Six questions (DRAFT; the deck's Section 11 is empty) → `items`
- [x] "Still have questions? / Talk to an admissions counsellor, one to one / Request a callback" → `help`

## 16 Close (`close.ts`, `v3Close`)

- [x] V1 chip, title, line, CTAs, facts, photo → `label`, `title`, `lede`, `primaryCta`, `secondaryCta`, `facts`, `image`

## 17 Footer (`footer.ts`, `v3Footer`) and nav (`nav.ts`, `v3Nav`)

- [x] V1 footer: brand line, CTAs, Explore / Next steps columns, Campus (place, address), tagline "For people who build.", legal, back to top → `v3Footer`
- [x] V1 navbar: seven links, "Download Brochure", "Join the waitlist", Menu / Close menu → `v3Nav.menu`, `.bar`, `.secondary`, `.primary`
- [x] V1 bottom nav: five items, "Request a callback", phones' apply bar and tabs → `v3Nav.sections`, `.callback`, `.phoneBar`

## Deliberately merged (two into one)

- **Hero proof bar → careers figures.** The deck's proof bar repeats three careers figures (44 LPA, 12+,
  1,200+). Kept once in `v3Careers.figures` with the proof bar's wording in `.proof`; `v3Hero.proof` keeps the
  bar for a builder who wants it, ₹X Cr+ hidden. Reason: one set of figures, said once (V1's call too).
- **Reels.** V1 renders the same five reels twice (under internships, "Student testimonials. In their own
  words.", and in its own Stories section). One list, `v3Stories.reels`, the internship heading as its tail.
- **"Your first business starts in Year 1."** The deck's outcomes bottom line and V1's closing title: one
  line, in `v3Outcomes.bottomLine` and as `v3Close.title`'s lead.
- **Pillar figures.** As V1, each pillar's figure is lifted out of its line or a point so it is not said twice.
- **Ventures by business.** V1 lists each business's ventures in its proof panel and the deck in a carousel:
  one list, `chapters.business.built.items`, with `category` linking each to its business.
- **AI chips and step badges.** The deck's chips are V1's step badges; both kept (`chips`, `steps[].badges`)
  as they are the same four facts.
- **Pillar 01 faculty points.** Said in `v3Pillars` and echoed as `v3Faculty.note` where the faculty are.

## Not carried over

- V1's Unsplash stand-in photos (not in the repo): Fam, Avendus and voice AI stories; Dubai, China, Southeast
  Asia; domestic terms 1, 4, 5, 6; six intern cards; the voice AI concierge. `image: null`. Antimattr's story
  uses its lab banner; the internships pillar uses Krishna's photo; Aashish's intern card uses Dream Kit's.
- V1's hidden still logo list in the hero (Uber, Colgate, McKinsey, IIM Ahmedabad; hidden by CSS).
- Gautham G. and Divya Venkataraghavan (faculty in content/people.ts with no portrait; not shown on V1).

## Facts that conflict between sources (to confirm)

1. **Global internships:** "12+" (careers, pillars, proof bar) vs "12" (internship stat card); places "US,
   Singapore, etc" (proof bar) vs "Bali, Singapore, New York and Germany" (careers) vs "Singapore, Dubai,
   etc" (pillars).
2. **₹44 LPA:** "Highest CTC at Scaler" (proof bar) vs "Offered via PPO to an undergraduate" (careers tile).
3. **Internships:** "Every student interns" and "100% internship placement across both SSB cohorts" (PGP) vs
   "96% secured internships by 2nd year".
4. **AI tools:** 30+ tools; the deck's strip names 9 + "+21"; V1's step card shows 8 + "+17".
5. **AI journey:** the deck's seventh stop is "Year 4"; V1's card labels it "Term 07".
6. **Global immersions:** "2+ global immersions" (pillar) vs "2 global immersions" (chip) vs four destinations
   (Singapore in Year 2; Dubai, China, Southeast Asia as Year 3 options).
7. **Live projects:** "4 live projects" (chip, pillar figure) vs six project cards; the pillar names
   "Mokobara, Ajio, Practo & Quenzy".
8. **Dream Kit:** "12,000+ paying customers" (deck overlay) vs "12,000+ students reached" (V1 main page) vs
   "used by 12,000+ students" (business carousel).
9. **Tanisha Singhal:** "13 brand deals" (deck) vs "10+ deals" (content/immersions.ts, from the team, and the
   curriculum's journey/ssb.ts).
10. **Backers:** "Sequoia, Tiger Global, Lightrock" (hero) vs "Peak XV, Lightrock and Tiger Global" (campus
    life) vs "Peak XV, Tiger Global & more" (VC Demo Days) vs "Lightrock, Peak XV & Sidhant Goyal" (the PGP's
    Hustle Program).
11. **Gahan AI founders:** "Sohini Hazra & Pallab Maji" (V1, content/innovation-lab.ts) vs "Pallab Maji,
    Uddalok Majumder" (content/deck.ts `deckLab.ventures`, not rendered).
12. **Fam PM intern:** the outcomes card has "[Name] from Uttar Pradesh"; the internship carousel names
    "Shruti" for the same role (PM intern at YC-backed Fam, 2 crore+ users). Likely the same person.
13. **Venture fund:** "₹5 Cr" (UG deck) vs the main page's "₹2Cr for now" (CLAUDE.md, 2026-11-16 review).
14. **Times of India:** the deck asks for the paper's logo on the wide tile; V1 took the wordmark off as
    unverified and keeps "featured in The Times of India" as words. TO CONFIRM.
15. **Ashneer Grover:** the main page removed his card (2026-11-19); the UG deck lists him and V1 shows him,
    with PLACEHOLDER copy and a CC BY-SA book photo.
16. **Spelling:** "UG Program" (deck headlines) vs "UG Programme" (eyebrow, footer); "Bangalore" (hero, FAQ)
    vs "Bengaluru" (campus, Gredo, footer). /v3 uses "programme" in edited copy and keeps the deck's headlines
    verbatim in `v3Hero.titles[].deck`.
17. **Internship roles line:** V1's "Roles across Product, Founder's Office, Marketing, Finance, Operations
    and Strategy" and the 24-logo grid are the PGP's (the live SSB page's), shown on the UG page.
18. **Stories:** the deck asks for SSB and SST (non-tech) videos; V1 shows five SSB PGP testimonials, whose
    covers carry baked-in headlines (the brief asks for no text on photos).
