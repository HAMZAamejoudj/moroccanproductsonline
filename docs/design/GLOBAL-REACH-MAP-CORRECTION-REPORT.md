# Global Reach Map — Correction Pass

Follow-up to `BOTANICAL-STORYTELLING-AND-GLOBAL-REACH-REPORT.md`. Scope: fix
the location claim, improve geographic/visual quality of the existing real
map, without touching the rest of the site.

## 1. Location claim corrected

`globalReach.originName`/`originCaption` previously read **"Morocco — HQ &
Production"**, implying Marrakech is both headquarters and production site.
That's wrong — production is in Agadir (a different city), per the About
page's own existing, verified content. Fixed in all 3 locales:

- EN: `"Marrakech, Morocco"` / *"Our commercial headquarters and export
  coordination office — the origin point for every international shipment."*
- FR: `"Marrakech, Maroc"` / equivalent, Marrakech-only claim.
- AR: `"مراكش، المغرب"` / equivalent.

No origin-marker copy anywhere now claims production happens at Marrakech.
Audited every `Casablanca` reference in the codebase (export/wholesale pages,
FAQs, guides, industry content) — all of them already correctly describe
Casablanca only as a freight/port gateway, never as headquarters, so no
further changes were needed there.

Section heading changed from "From Morocco to the World" to **"From
Marrakech to the World"** (and FR/AR equivalents) to match.

## 2. Real country borders added

`src/data/world-geography.ts` now also exports `WORLD_BORDERS_PATH` — a
topojson `mesh` of adjacent-country boundaries (only lines between two
different countries, not every internal admin line), from the same
`world-atlas` 110m `countries-110m.json` dataset, same Equal Earth
projection and viewBox as the land path, generated in the same precompute
script as before (not a runtime dependency).

## 3. Antarctica removed

The land GeoJSON's polygon rings lying entirely south of -60° latitude are
filtered out before projecting, per the brief — it added vertical space and
has no bearing on this commercial visualization.

## 4. Color/contrast fixed

Previous labels used the ivory text color unconditionally, which went
invisible whenever a marker sat over the (also ivory) continent fill. Fixed
by giving every permanent label (Marrakech + the 5 primary regions) a small
rounded, semi-opaque dark backdrop pill behind the text, so it reads
correctly over continent, ocean or borders alike, rather than trying to
conditionally recolor text per-pixel-position. Palette now follows the
brief's table directly: deep burgundy section/label-pill background
(`#361C1E`), ivory continents (existing `--color-background`), muted
warm-grey borders (`#C6B7AA`), origin red (`#C32B30`), destination red
(`#B94B50`), connection-line red (`#C85B60`).

## 5. Curved connections + hover highlighting

Straight lines replaced with a simple quadratic-bezier arc (perpendicular
control-point offset, capped so long intercontinental routes don't bow
excessively). Hovering/focusing a primary region now dims every other
primary route to 0.15 opacity and thickens the active one — satisfying
"highlight its corresponding route from Marrakech and temporarily reduce the
visual emphasis of unrelated routes."

## 6. Expanded international network, verified vs. illustrative

- **5 primary markets** (unchanged set — Europe/France, North
  America/United States, Middle East/UAE, Africa/South Africa,
  Asia-Pacific/India): visible curved line, always-on label pill, larger
  marker. Captions describe verified shipping *capability* (carriers,
  Incoterms, freight lanes already documented elsewhere on the site) — the
  Africa entry stays marked `status: "potential"` as before (it was already
  the one entry without an equally concrete capability claim).
- **10 secondary markets** (Germany, UK, Spain, Canada, Brazil, Saudi
  Arabia, Senegal, China, Japan, Australia): small dots only, no permanent
  line or label — name and the shared "illustrative, not a confirmed
  shipment destination" note appear only in the accessible panel below the
  map on hover/focus/tap. This matches the brief's "do not display all
  country names simultaneously" / "limited number of representative
  connection lines by default" instructions while still visually
  communicating a broader international footprint than 5 dots alone would.

All 16 country coordinates (1 origin + 15 destinations) were projected with
the exact same Equal Earth transform as the land/border paths, so every
marker aligns correctly with the real coastlines.

## What wasn't changed in this pass

- Still 110m Natural Earth resolution (not 50m) — same file-size tradeoff as
  before; swapping resolutions is a one-line change to the generation script
  if finer coastlines are wanted.
- No separate tablet-specific label-density tuning — the same markup runs at
  all breakpoints via responsive CSS sizing, not a hand-tuned intermediate
  state.
- Still no GSAP — same reasoning as the previous report (this sandbox can't
  `npm install` on the user's project to verify a build with a new
  dependency).
- No new real browser screenshots or recordings were produced here either —
  same long-standing sandbox limitation. Please verify the actual rendered
  map, hover behavior and label legibility in your own `npm run dev`.

## Validation

`npx tsc --noEmit -p tsconfig.json` — clean after every change in this pass.
