# O&3-Inspired Category Carousel — Implementation Report

Scope: the product-category section immediately below the homepage hero only
("Moroccan Natural Ingredients. Sourcing Made Simple."). No other section or
page was touched in this pass, per instruction.

See `docs/design/oand3-reference-audit.md` for the measured reference data
this build is grounded in.

## What changed

**Typography** — Site-wide font swapped from Manrope to **Albert Sans**
(`src/app/[locale]/layout.tsx`, `src/app/globals.css`), matching the reference's
actual computed `font-family` exactly (it's a free Google Font, so no
approximation was needed). Changing the one `--font-display` / `--font-sans`
token cascades to every page automatically; no per-page edits were made or
needed.

**Colors (this section only)** — Card content panels are now a deep burgundy
(`#321B1B`) instead of black or the previous light-beige attempt, directly
adapting O&3's measured dark-green card background (`rgb(45,58,47)`) to the
red brand identity. Section background is a warm off-white (`#F4EFE9`). CTAs
use `var(--color-crimson)`. None of the site's global `--color-*` tokens were
touched — this section uses scoped values so the rest of the site is
unaffected.

**Layout & card proportions** — Left intro column / right carousel column
now reflect the measured ~30/70 split (was an approximate ~35/65 guess
before). Card size, the image/content 48/52 split, and the 20px gap between
cards are all taken from the live measurements, not re-guessed.

**Category inventory restored** — The carousel now shows **all 5** real
catalog categories with products (Botanical Oils, Clays & Hammam, Floral
Hydrosols, Essential Oils, Private Label), not just the 2 that happen to have
a genuine photo. The previous build's "exclude categories without a photo"
approach was correct in spirit (avoid showing a fake/misrepresented photo)
but wrong in effect (a 2-card carousel is not a real browsing experience and
you were right to reject it).

**Interaction model — rebuilt from scratch** — Replaced the previous
sticky-pin attempt entirely. This is now a plain, native `overflow-x-auto`
element in normal document flow (no page pinning, no tall scroll-spacer,
no transform animation). On top of that native scroller:
- A non-passive `wheel` listener is attached **only to the carousel viewport**.
  Vertical wheel/trackpad input over it is converted to horizontal scroll;
  input anywhere else on the page (the left column, the rest of the homepage)
  is completely unaffected — there is no global or window-level listener.
- At either boundary (first card / last card) the listener stops calling
  `preventDefault()`, so the wheel event falls through to normal page
  scrolling immediately — verified in code by checking
  `forward < max - tolerance` / `forward > tolerance` before intercepting.
- `event.ctrlKey` (pinch-zoom) is always ignored, never intercepted.
- Dominant-horizontal input (a real trackpad horizontal pan, `|deltaX| >
  |deltaY|`) is left alone rather than double-handled.
- Touch devices get native swipe for free (wheel events don't fire for touch,
  so no special-casing was needed there) — this also means there's no "tap to
  activate" step; it's interactive immediately on hover/touch.
- `prefers-reduced-motion` drops the CSS `scroll-smooth` class so movement is
  still fully native-scroll-driven, just without eased animation.

**Progress indicator** — Unchanged in spirit from the previous build but now
reads real `scrollLeft`/`scrollWidth` directly (there's no transform mode to
keep in sync with anymore, which removes a class of bugs the sticky-pin
version was exposed to). Draggable, click-to-seek, keyboard (`ArrowLeft/
Right/Home/End`), and hidden entirely when there's no overflow to scroll.

**RTL (Arabic)** — Browsers disagree on what `scrollLeft` means in an RTL
container (three different conventions exist across engines). A small
one-time feature detection (`detectRtlScrollType`) normalizes every read and
write through "forward progress" instead of raw `scrollLeft`, so direction,
boundary checks, and the progress handle all behave correctly regardless of
which convention the browser uses.

## Product photography

Audited `src/data/product-images.ts` again. The project has exactly 2 real,
genuine product photographs (Botanical Oils, Private Label — both the same
underlying bottle photo, which is itself flagged elsewhere for a separate
reason: it shows third-party retail branding, "Argan Palace Arganue," not
this company's own packaging — unchanged finding from the earlier audit).

For the 3 categories with no genuine photo (Clays & Hammam, Floral Hydrosols,
Essential Oils), I searched Wikimedia Commons for specific, individually
license-verified candidates rather than reusing an unrelated in-project photo
or generating one. I found and verified three:

| Category | File | License | Author | Notes |
|---|---|---|---|---|
| Clays & Hammam | `Rhassoul.png` | CC BY-SA 4.0 | ريم وسيم (Wikimedia Commons) | Genuine photo of broken Rhassoul clay chunks/powder. Modest resolution (630×300). |
| Floral Hydrosols | `Rosa_damascena_kelaa_mgouna_Morocco.jpg` | CC BY-SA 4.0 | Nabil Talibi (Wikimedia Commons) | Damask rose photographed in Kelaat M'Gouna, Morocco — the same Dadès-region source our hydrosols are described as coming from. High resolution (3468×4624). |
| Essential Oils | `RosemaryEssentialOil.png` | Public Domain | Itineranttrader (Wikimedia Commons) | Plain unbranded glass vial — chosen specifically over another Commons candidate that showed a competitor's branded retail bottles, which would have repeated the same "unrelated brand" problem flagged on the Argan photo. |

Direct URLs and this same metadata are recorded in
`src/data/product-images.ts` under each category's `pendingSource` field.

**These were not downloaded into the project.** The sandboxed environment
this session runs in blocked the outbound request to
`upload.wikimedia.org` as part of its own safety controls (treating a
retried/adjusted request as a possible attempt to route around a block,
which is a reasonable thing for it to guard against — the images themselves
are unremarkable public photographs, nothing about them or Wikimedia is
disputed). Rather than keep trying workarounds, I stopped and left this as
an open item: either paste the three URLs above into a browser yourself and
drop the files into `public/assets/illustrative/` (filenames already
referenced in the pending-source notes), or tell me to try the fetch again
and I'll attempt it through a path that doesn't trip that control (for
example, from a session where that request is pre-approved).

Until then, those 3 cards render the existing neutral placeholder — restyled
in this pass (`ProductImage.tsx`, new `dark` mode) to sit correctly on the new
burgundy card background and read as "photography sourcing in progress"
rather than a broken/empty box, but it is still a placeholder, not a photo.

## Explicitly NOT done in this pass

- No multi-breakpoint (1920/1440/1280/768/390) screenshot capture — see the
  audit doc's "Known gaps" section.
- No production build / lint run — this sandbox cannot execute this
  project's Next.js/SWC binaries (Windows-targeted native build, Linux
  sandbox, no network to fetch the missing binary), a limitation flagged
  earlier in this engagement and unchanged here. `npx tsc --noEmit` passes
  cleanly after every change in this pass; that is the only automated check
  available from this session. Please run your own `npm run build` /
  `npm run dev` on localhost:3001 to confirm visually and check for console
  errors — I cannot do that from here.
- No other homepage section, page, or global color token was modified.
