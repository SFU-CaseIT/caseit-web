# CaseIT 2027 design audit: Figma ↔ code

Source of truth: Figma file `EKBWp5tCqGGxmzBwYHVYHw`, page "revising - evelyn" (`201:2`), components section `490:118` and the eight `*-revised` / `about-pivot` frames. Figma was only read, never edited.
Code: `/Users/evelynyu/Desktop/caseit-web` as of 2026-12-13 (other sessions were editing the homepage, nav, footer and page routes at the same time, so line numbers can drift).

Review the new components at **http://localhost:3000/components-preview**. The route is dev-only: it is noindexed and returns 404 in production. None of the new components are wired into real pages.

---

## (a) Component map

### Figma components (section `490:118`)

| Figma component | Variants / prototype | Code | Status |
|---|---|---|---|
| Nav Link `490:130` | State Default/Hover × Dropdown Yes/No; hover adds → (12px); dropdown opens on mouse-enter | `components/layout/Header.tsx`, `components/layout/Dropdown.tsx` | **Exists.** Not rebuilt; owned by the nav session |
| Top Navigation `490:378` | Logo + 4 Nav Links | `components/layout/Header.tsx` | **Exists** |
| Footer `497:731` | Logo row + 4 link columns; links use Nav Link hover | `components/layout/Footer.tsx` | **Exists but differs** (see B4, A1) |
| CTA link `490:428` | Color Default/Inverse × State Default/Hover; hover = 4px gradient border, annotated "draw around the rectangle" | Inline only in `components/home/SponsorPreview.tsx:58-74` + `styles/globals.css:298-341` | **Built new:** `components/ui/CtaLink.tsx` (`color`, `icon: network/email/node`) |
| Sponsor card `497:590` | Color Default (white)/Inverse (#3a3a3a) × Default/Hover; hover = 1px border + ↗ | Inline in `components/home/SponsorPreview.tsx:82-101` + `globals.css:343-358` | **Built new:** `components/ui/SponsorCard.tsx` (+ `LogoGrid`) |
| Page link `499:836` | Default/Hover; hover = 2px gradient underline | `components/home/ReadCaseITStoryButton.tsx` (hard-coded label + href) + `globals.css:360-381` | **Built new (generic):** `components/ui/PageLink.tsx` (`href` or `onClick`, `size h3/h6`) |
| OC image `504:3576` | Image=1 (→ next) / Image2 (← prev); ON_CLICK swaps | none | **Built new:** `components/ui/OcImageCarousel.tsx` (N images, 200ms cross-fade) |
| Schedule `541:684` | Default (205w + "See full") / Variant2 (465w + ✕ + descriptions); "See full" ON_CLICK → Variant2 | none | **Built new:** `components/ui/ScheduleDay.tsx` (✕ returns to Default: no close interaction in Figma) |

### Repeated patterns across the page frames

| Pattern (frame · node) | Code | Status |
|---|---|---|
| Figma text styles (Desktop/* + Mobile/*) | `styles/globals.css:172-188` (`page-hero-title` etc., not tied to Figma sizes) | **Built new:** `components/ui/typography.tsx` (`Heading`, `Text`, `textStyles`) |
| Stat block "64 competitors" (home `435:1223`) | `components/animations/StatisticsReveal.tsx` | **Exists** |
| Image + uppercase caption (home `435:1780` …) | `components/media/RevealImage.tsx` (`caption`) | **Exists** |
| World map + red "CaseIT" label (home `499:950`, `499:3496`) | `components/GlobalMap*.tsx` | **Exists.** Label also built as `MapLabel` in `components/ui/cards.tsx` |
| Partner logo grid (home `497:808`, about `505:3833`, in-kind `296:287`) | Inline placeholders in `SponsorPreview.tsx:81-102` | **Built new:** `LogoGrid` |
| Media + text row (about `505:4286`, sponsor `505:4009`) | none | **Built new:** `MediaTextRow` (`layout="beside"` / `"above"`) in `components/ui/sections.tsx` |
| Profile card "Hire Our Team" (about `242:9811`) | none | **Built new:** `components/ui/ProfileCard.tsx` (gradient + cursor "Open resume" pill, per annotation) |
| Timeline cards (about `231:9724` …) | Inline in `app/(public)/about/page.tsx:105-158` | **Exists but differs** (B6) |
| Past winners cards (about `233:9746`) | Inline in `about/page.tsx:172-185` | **Exists** |
| Global community toggle + globe (about `235:9755`) | `components/about/GlobalCommunityFilter.tsx`, `about/page.tsx:188-222` | **Exists** |
| Media gallery tiles (about `242:9784`) | `components/about/MediaGallery.tsx` | **Exists** |
| Info cards Dates/Location/Iteration (caseit-2027 `296:534`) | Inline in `app/(public)/event/page.tsx:61-85` | **Exists but differs** (B5) |
| Welcome card (caseit-2027 `505:3988`, `505:3990`) | Inline in `event/page.tsx:93-130` | **Exists inline;** reusable `WelcomeCard` built |
| Location card + category legend (caseit-2027 `499:3543`, `499:3544`) | none | **Built new:** `LocationCard`, `CategoryLegend` |
| Sponsor tier panel (caseit-2027 `505:3976` …, sponsor `296:230` …) | none (`components/pages/sponsorItems.tsx` is the old site) | **Built new:** `SponsorTierCard` |
| Numbered card (compete `440:2144` …) | none | **Built new:** `NumberedCard` |
| Process steps + dashed connector (compete `505:4279`) | none | **Built new:** `ProcessStep`, `ProcessSteps` |
| Testimonial card: spotlight (compete `443:2721`) / host (join `505:4271`) | none | **Built new:** `TestimonialCard` (`variant`) |
| Contact prompt (compete `541:613`, sponsor `505:4016`) | none | **Built new:** `ContactPrompt` |
| Portfolio card (join `442:2360` + icon `443:2686`) | none | **Built new:** `PortfolioCard` (icon slot; the 4 network icons are loose vectors in Figma and not exported) |
| Position card (join `541:614`) | none | **Built new:** `PositionCard` |
| Dark CTA panel "Apply" (join `442:2453`) | none | **Built new:** `CtaPanel` |
| FAQ item (contact `505:3994`) | `components/faq.tsx` (accordion, old style) | **Exists but differs** (B7); static `FaqItem` built |
| Contact form + Quick Info panels (contact `442:2597`, `442:2610`) | `components/TextBox.tsx` | **Exists but differs** (B8). Not rebuilt: it is page-specific and needs a decision on form handling |
| Red pill button "Send →" (contact `541:840`) | `components/buttons.tsx:75` `RoundedButton variant="red"` | **Exists but differs** (B8) |
| Background gradients / network decoration | `components/layout/ScrollGradient.tsx`, `components/NetworkDecoration.tsx`, `globals.css:61-80` | **Exists** |

New files: `components/ui/{tokens.ts, typography.tsx, CtaLink.tsx, SponsorCard.tsx, PageLink.tsx, OcImageCarousel.tsx, ScheduleDay.tsx, ProfileCard.tsx, cards.tsx, sections.tsx, index.ts}`, `app/(public)/components-preview/page.tsx`, assets in `public/imgs/ui/` (Figma exports; the `sample-*` files are showcase-only).

### Showcase vs Figma (checked in the browser at 1280px)

- **CTA link:** layout, icon and 20px label match `490:427`/`490:484`. On hover the 4px border draws clockwise from the top-left in black → red → rose (inverse: red → rose), as in `491:520`/`491:531`. It uses ease-out `0,0,0.2,1` over 500ms. The home `SponsorPreview` button uses a different curve (B3).
- **Sponsor card:** 230×106 proportion, 12px radius and #3a3a3a / white fills match. The sample logo needed Figma's crop box (Figma crops the exported Microsoft PNG); real logos should be supplied trimmed.
- **Page link:** 28px DIN Cond Medium plus 16px arrow. The hover underline is the 2px gradient from `499:841`, growing from the left.
- **OC image:** red 23px chevron sits right-centre on the first image and left on the last, as in `504:3575`/`505:3606`.
- **Schedule:** 205px collapsed / 465px expanded, red header and pink body match `541:683`/`541:685`. "See full" expands; ✕ collapses.
- **Profile card:** 281×464-ish, gradient on hover, pill follows the cursor (matches `242:9811` + `242:9836`).
- **Numbered / process / position / FAQ / location / testimonial / welcome / tier / contact prompt / Apply panel:** sizes, fills, radii and type sizes follow the node values listed in each component's header comment.

---

## (b) Inconsistencies

Each entry gives a recommendation. Nothing was changed to resolve them.

### A. Inside Figma (same element styled differently)

| # | What | Where | Recommend |
|---|---|---|---|
| A1 | **Footer is a component on home only; every other page has a detached copy that differs.** Column order is Competition · Get Involved · Connect · Other on home (`497:732`) but Connect · Get Involved · Competition · Other on about `242:9859`, pivot `551:1101…`, caseit-2027 `438:2082`, compete `296:1487`, sponsor `438:1839`, join `442:2415`, contact `442:2520`. Labels: "Join our team" / "About PIVOT" (home) vs "Join the team" / "PIVOT" (others). | home vs all other frames | Replace the detached footers with the Footer instance. Pick one order and wording. Code uses Competition-first with "Join the team" + "About PIVOT" (a mix of both). |
| A2 | **Footer typography uses off-system fonts.** Column titles are "DINCond-Medium Regular 32" (a locally installed PostScript family, not the library "DIN Cond Medium"). In every detached footer, "Home" and "Land Acknowledgement" are **D-DIN Regular 20** while their siblings are DIN Regular 20 (e.g. `242:9884`, `242:9891`, `296:1512`, `296:1519`). © 2027 is unstyled DIN 15. | all footers | Re-link titles to Desktop/h2 (32) and links to Desktop/body/md (20). |
| A3 | **Section-title size varies (56 vs 44 vs 40).** Most section titles are Desktop/display/lg 56 ("Timeline", "Process", "Our sponsors", "Sponsorship Tiers"), but "Schedule" `296:1425` and "Competitor Spotlights" `441:2182` are display/md 44. "What is SpirIT?" `310:1560`, "Mission & Vision" `223:9695`, "A proven global community" `236:9756` and "24 years bridging…" `435:1203` are h1 40. | caseit-2027, compete, about, home | Standardize page-section titles on **display/lg 56**; keep h1 40 for sub-sections inside a section. |
| A4 | **Unstyled text that duplicates or nearly duplicates a style.** join: "Portfolios"/"Positions"/"Eligibility" are 56 with no style (`442:2361`, `441:2345`, `442:2389`); contact "Frequently Asked Questions" `442:2622` 56 unstyled. Card titles are 24 unstyled (join `442:2362`, contact "Quick Info" `442:2611`), with body 13 unstyled (`541:623`). compete numbered-card titles are **30** and bodies **17** (`440:2145`, `440:2147`), sizes that exist in no style. compete process body 14 and spotlight name 15 / meta 12 are unstyled. Timeline years are **DIN Cond Bold 24** (`229:9701`) and past-winner years Cond Medium 24 (`233:9748`). | join, contact, compete, about | Apply the matching styles: 56 → display/lg; 24 titles → Mobile/h2 or move to Desktop/h4 22 / h3 28; 30 → h3 28; 17 → body/md 20 or body/sm 15; 13 → body/xs 14. Replace Cond Bold with Cond Medium unless bold numerals are intentional (then add a style). |
| A5 | **Schedule dress code uses a Mobile style on desktop.** "[Dress code]" is Mobile/body/md 15 (`I541:715;541:635`); its siblings use Desktop/h6 and Desktop/body/xs. | caseit-2027 Schedule | Use Desktop/body/sm (also 15) or label/din 15. Visually identical, but tokens stay consistent. |
| A6 | **CTA link icons are inconsistent and the label text is overridden in place.** compete `505:3875` and sponsor `505:3933` use the CTA link instance with "Email now" + an envelope (54×41). join "Apply" `442:2401` is a hand-built copy with a 52×37 envelope. sponsor hero `296:218` is a detached copy, not an instance. The component's text layer is still called "Request sponsorship package". | compete, sponsor, join | Make every CTA an instance, with the icon as a slot. Built code treats `icon` as a prop. |
| A7 | **Sponsor-card colour mismatch.** about "Sponsors" `505:3834-3837` uses the **Inverse** (dark) card on a white page, while caseit-2027 and sponsor use Default (white) on light panels. The Default variant is also misspelled "Color=Defaul" on its default state (`497:594`), so it can't be swapped cleanly. | about, components | Use Default on white backgrounds. Rename the variant to "Default". |
| A8 | **Image + text rows use two layouts.** about OC rows `505:4286`: heading 40 beside the image, body 20, image 515×243. sponsor "Why sponsor" `505:4009`: heading 56 above, body 24, image 435×333. | about vs sponsor | Both are reasonable; keep the two layouts (built as `layout` prop) but align body size (20 or 24) across them. |
| A9 | **Testimonial cards are two unrelated designs.** compete spotlight `443:2721`: #141414, radius 12, avatar 56, name Cond Medium 15. join host `505:4271`: #5f5f5f, radius 8, avatar 111, name h6 18. | compete vs join | Pick one card. Recommend the compete version (dark, matches contact panels) with name at h6 18. |
| A10 | **Dark greys drift.** #111 (profile cards, Apply panel, title-tier), #141414 (spotlight cards, contact panels `442:2597`), #3a3a3a (inverse sponsor card), #595959 (timeline cards `231:9724`), #5f5f5f (join testimonials). | about, compete, contact, join | Collapse to black-100 #111 and color-14 #3a3a3a; drop #141414 and #595959 (timeline → #5f5f5f grey-400 or #3a3a3a). |
| A11 | **Corner radii vary for the same role.** Map labels: "CaseIT" pin radius 4 (`499:3496`) vs "Simon Fraser University" radius 8 (`242:9767`). Cards: 12 (numbered, process, spotlight, profile), 16 (portfolio, position, contact panels), 8 (timeline, host testimonial), 20 (past winners), 0 (tier panels, welcome card). | various | Use 12 for cards, 4 for small labels, 0 for full-width panels. |
| A12 | **Sponsor tiers designed twice.** caseit-2027 "Our sponsors": a logo card + "Platinum Sponsor" (h5) + sponsor name (h1), long copy 15. sponsor "Sponsorship Tiers": tier title h1, copy 20, logos with "2027 Sponsor" captions. Capitalisation differs ("Title Sponsor" vs "Title sponsor"). Bronze rect `296:255` has a stray #f3f0f0 stroke. | caseit-2027 vs sponsor | Intentional content difference is fine. Unify capitalisation (sentence case) and remove the stray stroke. |
| A13 | **Field Guide legend: two categories share a colour.** "Coffee & Quick Eats" `499:3548` and "DiscoverIT & Attractions" `499:3551` are both #346bda. | caseit-2027 | Give each category its own colour. Code keeps them equal until decided (`LOCATION_CATEGORIES` in `cards.tsx`). |
| A14 | **Hero sizes vary.** Home hero is display/xl 96 ("Unparalleled"); every other hero title is display/lg 56; join hero copy runs 5 lines at body/lg 24. | home vs others | Fine as a deliberate home exception. |
| A15 | **Page-link label size is fixed at 28 except inside Schedule (18).** "Learn more about sponsoring CaseIT" (about `505:3779`) and "Meet the 2027 team" (join `541:605`) are 28. Fine, but on about it sits under a 4-column grid where 28 reads large. | about | Keep 28 (h3); built `size` prop covers 18. |

### B. Figma vs current code

| # | What | Figma | Code | Recommend |
|---|---|---|---|---|
| B1 | **Hero / section title sizes are not on the type scale.** | Hero titles display/lg 56; section titles 56; card titles 22–32 | `styles/globals.css:172-188`: `.page-hero-title` clamp(24px…48px), `.page-section-title` clamp(36px…56px), `.page-card-title` 24px, `.page-card-description` **12px**. Used by `app/(public)/compete/page.tsx:15`, `join/page.tsx:15`, `contact/page.tsx:15`, `sponsor/page.tsx:41`, `event/page.tsx:53,69,100`, `about/page.tsx:55,79,129,196` | Move pages onto `textStyles` / `Heading` from `components/ui/typography.tsx` (mobile→desktop pairs from Figma). Hero titles should hit 56px at desktop, not 48. |
| B2 | **Legacy heading classes still exist.** | — | `globals.css:215-231` `.text-header1-4`, `.text-paragraph` (Tailwind font-bold/semibold), used by `components/text.tsx:33` and `components/faq.tsx` | Remove once the old components are retired. |
| B3 | **CTA hover easing.** | Prototype hover + annotation "draw around the rectangle" | `globals.css:340` uses `cubic-bezier(0.25,0.46,0.45,0.94)` (ease-out quad) for `.sponsor-package` | Use the site ease-out `0,0,0.2,1` (as in `CtaLink`) or keep quad deliberately; the user's sponsor-btn session chose quad, so confirm. |
| B4 | **Footer type.** | Titles DIN Cond Medium 32 (h2), links DIN Regular 20 (body/md) | `components/layout/Footer.tsx:91` titles `font-dinPanCond font-bold text-xl md:text-2xl` (24px, bold); links `text-sm md:text-base` (16px) in `font-dinPan` | Footer was moved to Adobe DIN Paneuropean on purpose; at minimum match sizes (32 / 20) or confirm the smaller sizes. Footer link hover in code (`opacity-70` + arrow) matches Nav Link hover-with-arrow. |
| B5 | **Info cards (Dates/Location/Iteration).** | Title Desktop/h2 32, value body/lg 24, #111 cards, square | `event/page.tsx:64-77` uses `page-hero-title` (≤48px) for the title and `bg-neutral-950/95` | Use h2 32 + body-lg 24 and `bg-[#111111]`. |
| B6 | **Timeline cards.** | #595959 solid, radius 8, year DIN Cond Bold 24, body 15; grey 14px dots on a 3px black line | `about/page.tsx:126-151` `bg-black/80 backdrop-blur-sm`, rounded-lg, description 12px (`.page-card-description`); dots red with white border (`:141`); line `h-px bg-black/50` (`:116`) | Follow Figma: body 15, grey dots, 3px black line; decide on #595959 vs #3a3a3a (A10). |
| B7 | **FAQ.** | Static list, red 6px bar, #e0d8d8 border, question 18 Cond Medium, answer 14 | `components/faq.tsx` accordion with arrow images, `text-header4` (semibold 18) | Use `FaqItem` (static, as drawn) or confirm an accordion is wanted. |
| B8 | **Form controls and pill buttons.** | Inputs #d9d9d9 fill, radius 4, 34px high, placeholder #8a8a8a 14; labels h6 18 white. "Send →" pill #be3b35, radius 20, 3px gradient stroke (#000 → #be3b35 → #ffd0d0), Cond Medium 18 | `components/TextBox.tsx:17` rounded-md (6px), 44px min height, border-black/white, `text-sm font-semibold` label. `buttons.tsx:75-125` `RoundedButton` red = `bg-redDark` (#C53434) 15–17px, no gradient stroke | Build the contact form against Figma when that page is done; add a `variant="gradient"` to `RoundedButton` or a new `PillButton`. Note `redDark` #C53434 ≠ Figma red-100 #BE3B35 (B9). |
| B9 | **Colour tokens.** | red-100 #be3b35, black-100 #111, pink-100 #f3f0f0, pink-200 #e0d8d8, grey-100 #d9d9d9, grey-300 #8a8a8a, grey-400 #5f5f5f, color-14 #3a3a3a | `tailwind.config.ts`: `red` #DA1313, `redDark` #C53434, `buttonBlack` **#C53434** (a red named "black"), `greyDark` **#FAFAFA** (a light grey named "dark"), `sectionBlack` #2B2B2B; none of the Figma values. `globals.css:61` `--caseit-red` #be3b35 is correct. | Add the Figma colours to `tailwind.config.ts` (e.g. `caseit-red`, `ink`, `pink-100`, `grey-100/300/400`, `card-inverse`) and replace the hex arbitrary values in `components/ui/*` (listed in `components/ui/tokens.ts`). Retire the misnamed tokens. |
| B10 | **Sponsor card in code differs from the component.** | Default bg #3a3a3a, hover border #d9d9d9 + ↗ (11px) | `SponsorPreview.tsx:85` bg #252525; `globals.css:343-347` hover bg **#171717** + border white/90 | Use `SponsorCard` (inverse) in `SponsorPreview`; Figma hover keeps the bg and only adds the border + arrow. |
| B11 | **Page link hover.** | 2px **gradient** underline (#111 → #be3b35 → #d8c7c7), arrow static | `globals.css:360-381` black underline, `transition: 200ms ease` (not ease-out), arrow nudges 4px right | Use gradient + ease-out (`PageLink`). Keep the arrow nudge only if the user added it on purpose. |
| B12 | **Body font.** | Body copy is "DIN Regular" (= `font-dinText`); headings "DIN Cond Medium" (= `font-din font-medium`) | Pages mostly use `font-din` without `font-medium` for body (D-DIN, a different cut) e.g. `compete/page.tsx:19` inherits `font-sans` = D-DIN; `about/page.tsx:59` | Set body copy to `font-dinText` (or make `font-sans` point to DIN Regular). |
| B13 | **Missing route.** | about-pivot `551:766` (blue variant of About) | No PIVOT page; nav "PIVOT" dropdown and footer link to `/about#pivot` (`Footer.tsx:42`) | Needs a `/pivot` route (being handled by the page sessions). |
| B14 | **Duplicate legacy components.** | — | `ImgButton` defined twice (`components/ImgButton.tsx`, `components/buttons.tsx:48`); `buttons.tsx` `RoundedButton`/`SquareButton` nest `<button>` inside `<Link>` (invalid HTML) | Remove once pages move to `components/ui`. |

---

## Notes for wiring (not done)

- Page sessions can import from `@/components/ui` (barrel). Props are documented in each file's header and in the shared notes file `components-ui-api.md`.
- Files I didn't touch because other sessions own them: `styles/globals.css`, `tailwind.config.ts`, Header/Dropdown/Footer, homepage files. Changes they would need are B2, B3, B4, B9, B10 and B11 above.
- The four join portfolio icons (`443:2686`, `443:2696`, `443:2704`, `443:2712`) are Boolean groups of loose vectors. Export them as SVGs (or turn them into components) before they can be used in `PortfolioCard`.
