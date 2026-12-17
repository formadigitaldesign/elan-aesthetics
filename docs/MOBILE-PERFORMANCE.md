# ÉLAN Aesthetics: mobile scrolling notes

Status: verified smooth on a physical iPhone by the site owner (preview, 2026-12-17) and approved for production. Playbooks: `formadigitaldesign/aurel-estates` `docs/FORMA-MOTION-PLAYBOOK.md`, `formadigitaldesign/morrow-coffee-house` `docs/MOBILE-PERFORMANCE.md`.

ÉLAN uses no GSAP, ScrollTrigger or Forma Motion, so the AUREL/MORROW refresh and tier fixes do not apply. Its scroll cost came from its own handlers in `js/app.js`. Lessons applied from `formadigitaldesign/aurel-estates` (735b671) and `formadigitaldesign/morrow-coffee-house` (f718480).

## Confirmed causes (baseline, simulated 390 px, 4x CPU, scripted full-page scroll)
- The scroll handler wrote the progress bar's `width` (a layout property) and read `scrollHeight` on **every scroll event**: about one layout per event (home: 3,426 layouts, 1.65 s of layout time).
- A second scroll handler interleaved `getBoundingClientRect()` reads for every pending reveal and every parallax image with `style.transform` writes, forcing another layout each time.
- Large photographs revealed with an animated `clip-path` (1.3 s) and `will-change: transform` sat permanently on every image frame.

## Changes
- Progress bar uses `transform: scaleX()`; scroll height is cached (resize, load and a ResizeObserver refresh it).
- Both scroll handlers are merged into one `requestAnimationFrame` per frame, reads first, writes after.
- Parallax runs on fine-pointer screens of 810 px and wider only; `will-change` is scoped to those images.
- Touch and narrow screens: image reveals fade instead of animating `clip-path`; lazy photographs are decoded 1.5 screens ahead (IntersectionObserver and `decode()`).
- Desktop keeps the clip-path reveals, the parallax and every treatment-page interaction.
- Cache version `v=3`.

## Simulated results (home / treatments / chemical-peel / consultation / about, 390 px)
| Page | Layout passes | Layout time | Main-thread task |
|---|---|---|---|
| Home | 3,426 to 0 | 1,653 to 0 ms | 17.9 to 11.7 s |
| Treatments | 1,091 to 0 | 394 to 0 ms | 4.0 to 4.5 s (within noise) |
| Chemical peel | 1,974 to 0 | 665 to 0 ms | 7.0 to 4.7 s |
| Consultation | 947 to 0 | 380 to 0 ms | 3.3 to 2.6 s |
| About | 1,671 to 0 | 694 to 0 ms | 5.4 to 3.7 s |
| Home at 1440 px | 2,616 to 0 | 716 to 0 ms | 13.7 to 9.9 s |

Frame pacing was a flat 16.7 ms before and after, so main-thread cost is the meaningful signal; run-to-run noise is about 40%. These are simulations: the physical iPhone test is the acceptance gate.

## Remaining
Home still shows about 3,550 style recalculations (6,855 before); not investigated further (hero word animation and reveal transitions are the likely sources).

## Regression checks (390 and 1440 px, old build versus new, identical)
Menu sheet, family filters (1/2/3/2 treatments), concern filter, search, clear, treatment page, consultation request from a treatment, form validation and demo confirmation, FAQ accordion, progress bar (full at the bottom), header state, every route without overflow or console errors.
