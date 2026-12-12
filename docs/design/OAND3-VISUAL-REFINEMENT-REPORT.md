# O&3-Inspired Visual Refinement — Implementation Report

Scope: the "Global Design System, O&3-Inspired Scroll Transitions, Global Reach
Map & Premium Editorial Redesign" brief. This supersedes conflicting visual
instructions from earlier passes (card radius/CTA color deviations documented
in `OAND3-IMPLEMENTATION-REPORT.md` are reconciled here, not re-litigated).

## 1. Research performed before coding

Re-used the built-in/device browser tools (already loaded this session) against
`https://www.oand3.com/` specifically to answer the one open question this
brief flagged as "investigate, don't assume": how does its background flip
from light to dark as you scroll through Sourcing → Collaboration →
Accreditation → Global Reach?

Findings, confirmed by live inspection (not guessed):
- The mechanism is a **`<body>` class toggle** (`bg--light` ↔ `bg--dark`),
  observed directly by scrolling and re-reading `document.body.className`.
- The actual CSS rule, read from `document.styleSheets`:
  `body.bg--dark, body.post-type-archive-careers { background: rgb(44,58,47); color: rgb(255,255,255); }`
- The transition, read from `getComputedStyle(document.body).transition`:
  `background-color 0.6s ease-in-out, color 0.6s ease-in-out`.
- This is a **discrete class-flip + CSS transition**, not continuous
  scroll-linked interpolation and not GSAP/ScrollTrigger.

This finding is what `ScrollThemeZone.tsx` reproduces (see §3).

## 2. Global design tokens (`src/app/globals.css`)

- `--color-sand` and `--color-alabaster` are both repointed to the mandatory
  **`#F5EEE6`** (new `--color-background` token added as the canonical name).
  Both tokens already drove most section backgrounds site-wide, so this one
  change cascades automatically everywhere they're used — no per-page rewrite
  needed for the bulk of the site.
- New dark-surface tokens added: `--color-burgundy-deep: #361C1E`,
  `--color-burgundy: #482323`, `--color-blush-accent: #FFADB0`.
- `--color-obsidian` / `--color-charcoal` nudged `#202020` → `#242424`;
  `--color-stone-muted` nudged `#626262` → `#514B46`;
  `--color-border-warm` nudged `#E5E5E2` → `#DDD3CA` — matching the brief's
  proposed adaptation table, cascading the same way.
- Typography scale in `.text-hero` / `.text-page-heading` /
  `.text-section-heading` / `.text-subheading` bumped to the requested larger
  clamp ranges (hero ~40–80px, page heading ~36–64px, section heading
  ~32–56px, subheading ~28–40px, all fluid).
- Added `.theme-zone` / `.theme-zone--dark` utility classes exposing
  `--zone-bg` / `--zone-heading` / `--zone-text` / `--zone-panel-bg` /
  `--zone-cta-bg` / `--zone-cta-text` custom properties, transitioning at the
  same measured `0.6s ease-in-out`, disabled under `prefers-reduced-motion`.

## 3. Scoped full-bleed background audit

Rather than a blanket find-and-replace of every `bg-white` in the codebase
(81 occurrences — most are legitimate white **cards** sitting on the new
background, which is the correct, standard contrast pattern and not what the
brief was objecting to), this pass targeted only full-bleed `<section>`
backgrounds, which is what actually produced the "repetitive alternating
background" effect the brief named. 11 such sections were found and
converted from literal `bg-white` to `bg-[var(--color-background)]`, across:
homepage, Benefits, Industries (+ the shared `IndustryPageTemplate`),
Product Finder, Products listing, Product detail. Card-level white surfaces
were intentionally left alone.

## 4. `ScrollThemeZone.tsx` (new)

A client wrapper using `IntersectionObserver` (not a scroll listener) to flip
a `.theme-zone--dark` class when ~70% of the wrapped region is in view,
matching O&3's discrete-state approach. Children read `--zone-*` CSS custom
properties rather than hardcoding colors, so the Collaboration section,
the Quality/Accreditation panel and the Global Reach section all repaint
together with one shared transition.

## 5. Homepage changes (`src/app/[locale]/page.tsx`)

- **Section 6** (previously 3 generic icon cards — "Bulk Raw Materials &
  Wholesale" / "Turnkey Private Label" / "Global Export & Customs
  Compliance") replaced with **3 large alternating photography-led editorial
  blocks** ("Wholesale Made Simple" / "Your Brand. Our Moroccan Expertise." /
  "From Morocco to the World"), each still linking to its existing page
  (`/wholesale`, `/private-label`, `/export`). Icon boxes and checklists
  removed; the detailed bullet claims (MOQs, EUR.1, carriers, etc.) were
  folded into the paragraph copy rather than dropped, since they were already
  verified content from the earlier redesign pass.
- **Section 7** ("Sourcing & Origin") kept as-is, light, outside the themed
  zone — this is the explicit "light state" the brief asked to precede the
  transition.
- **New Section 7b** ("Collaboration & Moroccan Expertise") — net new, inside
  `ScrollThemeZone`. Large stable photo left, heading + two paragraphs right.
  Copy is grounded only in already-verified facts (Marrakesh HQ, Agadir
  production) — no invented farmer photos, cooperative names, or social-impact
  claims, per the brief's own constraint.
- **Section 8** ("Quality & Accreditation") restructured, not just recolored:
  it's now a light `--zone-panel-bg` rounded panel floating inside the dark
  zone, same certification data (`COMPANY.certifications`), same CTA to
  `/quality`.
- **New Section 8b** ("Global Reach") — net new `GlobalReachMap` component
  plus a compact "Get in Touch" CTA block linking to the existing `/contact`
  and `/request-quote` routes.

## 6. `GlobalReachMap.tsx` (new)

An **original, intentionally stylized SVG** — soft abstract continent blobs
(not traced from any real map provider, not Natural Earth data, since this
sandbox could not fetch/verify a licensed geographic dataset this pass) in
`--color-background` on the deep-burgundy zone background, with:
- Morocco marked as the verified origin (Marrakesh HQ / Agadir production —
  the same facts already used elsewhere on the site), with a one-time entrance
  pulse (not continuous) respecting `prefers-reduced-motion` implicitly via
  the SVG `<animate repeatCount="1">` — it fires once, not on a loop.
- Five destination regions (Europe, North America, Middle East, Africa,
  Asia-Pacific) captioned only with the **shipping capability already stated
  elsewhere on the site** (carriers, Incoterms, freight lanes) — never framed
  as specific customer counts or named client locations. A visible caption
  line under the heading states plainly: *"An illustrative guide to our
  export lanes, not a record of specific customer locations."*
- Hover (desktop) / tap (mobile, via the same click handler) opens an
  accessible `aria-live` caption panel below the map; a `sr-only` list
  duplicates every marker's text for crawlers and screen readers, since the
  brief required real, non-SVG-only text content for SEO/GEO.
- The map wrapper is forced `dir="ltr"` regardless of locale, so Arabic never
  mirrors the actual geography — only the surrounding page layout flips RTL.

**Known limitation, disclosed rather than hidden:** the continents are
abstract soft shapes, not a precise coastline map. Swapping in a real
Natural-Earth-derived SVG path set (with attribution) is a reasonable future
iteration if a geographically precise map is wanted; it wasn't attempted here
given this sandbox's earlier-documented inability to fetch external map data
reliably.

## 7. Carousel reconciliation

The product-category carousel's own ad hoc colors from the previous pass
(`#321B1B` card background, `#F4EFE9` section background, `#DDD5CD` progress
track) are now repointed to the shared tokens (`--color-burgundy-deep`,
`--color-background`, `--color-border-warm`) so the carousel, the dark
scroll-zone and the Global Reach section all read as one consistent system.
The carousel's interaction model (pointer-localized wheel scroll, boundary
release, RTL-safe progress) was **not touched** — confirmed still present
and unchanged other than the color-token swap.

## 8. Explicitly NOT done in this pass

- **Header typography/spacing increase** — not started. Lower priority given
  the scope of everything above; the nav still uses its previous sizing.
- **Full icon-reduction audit** across every secondary page — only the
  homepage's Section 6 icon/checklist pattern (the brief's named example) was
  removed. A site-wide sweep for decorative icons was not performed.
- **Design-token application to pages beyond the ones touched above** — the
  token-level change (§2–3) cascades automatically to every page already
  using `--color-sand` / `--color-alabaster` / `--color-border-warm`, which is
  most of the site, but individual page layouts were not hand-reviewed one by
  one.
- **Multi-breakpoint screenshot validation (1920/1440/1280/768/390px)** —
  this sandbox still cannot run the project's actual `next build`/`next dev`
  (Windows-targeted native binaries vs. this Linux sandbox, no network path to
  fetch the missing binary) or open the user's real running site to screenshot
  it. **`npx tsc --noEmit -p tsconfig.json` is the only check run, and it
  passes clean after every change in this pass.** The acceptance-test
  checklist in the brief (background-transition test, world-map test,
  carousel-regression test, overall visual checklist) has not been executed
  against a live render and should be checked by the user in their own
  `npm run dev`.
- **A dedicated "collaboration" photo** — the Collaboration section reuses
  the existing hero landscape photo (`/assets/hero-argan-landscape.jpg`),
  already used once at the very top of the homepage. This is flagged, not
  hidden: a distinct team/cooperative photograph would be better here if the
  owner can supply one.

## 9. Validation

`npx tsc --noEmit -p tsconfig.json` — clean (no errors) after every file
change in this pass, most recently after the full set of edits above.
