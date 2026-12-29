# CaseIT component catalog

This is an inventory of the reusable React components currently defined under
`components/`. Update it when adding, removing, or renaming a component.

## Shared components

| File | Components | Purpose |
| --- | --- | --- |
| [`Carousel.tsx`](./Carousel.tsx) | `Carousel` | Draggable, automatically scrolling carousel for child elements. |
| [`CaseItCountdown.tsx`](./CaseItCountdown.tsx) | `CaseItCountdown` | Countdown to a CaseIT event in a selected time zone. |
| [`ClarityAnalytics.tsx`](./ClarityAnalytics.tsx) | `ClarityAnalytics` | Consent UI and opt-in Microsoft Clarity analytics. |
| [`Countdown.tsx`](./Countdown.tsx) | `Countdown` | Animated numeric statistic with a label. |
| [`ImgButton.tsx`](./ImgButton.tsx) | `ImgButton` | Image card linked to a page, with an overlaid label. |
| [`buttons.tsx`](./buttons.tsx) | `ActionButton`, `ImgButton`, `RoundedButton`, `SquareButton`, `PivotButton`, `ArrowButton` | Native action button, link button styles, and a scroll-to-top control. |
| [`animations/FadeIn.tsx`](./animations/FadeIn.tsx) | `FadeIn` | Animated entrance wrapper. |
| [`animations/LoadingSpinner.tsx`](./animations/LoadingSpinner.tsx) | `LoadingSpinner` | Accessible, reusable loading indicator with a status label. |
| [`animations/Typerwriter.tsx`](./animations/Typerwriter.tsx) | `Typerwriter` | Accessible landing headline with a reduced-motion fallback. |
| [`media/RevealImage.tsx`](./media/RevealImage.tsx) | `RevealImage` | Image (or grey placeholder) whose brand-gradient cover slides away on first view, with optional parallax. |
| [`faq.tsx`](./faq.tsx) | `DesktopFAQ`, `MobileFAQ` | Expandable desktop FAQ and static mobile FAQ presentation. |
| [`footer.tsx`](./footer.tsx) | `Footer` | Site footer, navigation links, social links, and acknowledgements. |
| [`img.tsx`](./img.tsx) | `BgImgCenter`, `BgImgLeft`, `ImgLeft`, `ImgRight`, `IconImg` | Background image sections, paired image layouts, and icon/text layout. |
| [`imgRibbons.tsx`](./imgRibbons.tsx) | `ImgRibbonLeft`, `ImgRibbonRight` | Responsive image-and-content ribbons with optional hover images. |
| [`subpageBanner.tsx`](./subpageBanner.tsx) | `SubpageBanner`, `DiscoverITBanner` | Active subpage link and DiscoverIT section navigation. |
| [`TextBox.tsx`](./TextBox.tsx) | `TextBox` | Labeled, reusable native text input. |
| [`text.tsx`](./text.tsx) | `TextDot`, `OCText`, `BoldedText`, `NewLineText` | Reusable text treatments for profiles and formatted content. |
| [`TawkTo.tsx`](./TawkTo.tsx) | `TawkTo` | Lazy-loaded Tawk.to chat integration. |

## Navigation

| File | Components | Purpose |
| --- | --- | --- |
| [`layout/Header.tsx`](./layout/Header.tsx) | `Header` | Transparent responsive site header with navigation dropdowns. |
| [`layout/MobileMenu.tsx`](./layout/MobileMenu.tsx) | `MobileMenu` | Small-screen menu button and frosted-glass panel with collapsible categories. |
| [`layout/Footer.tsx`](./layout/Footer.tsx) | `Footer` | Responsive site footer with links and social destinations. |
| [`layout/ScrollGradient.tsx`](./layout/ScrollGradient.tsx) | `ScrollGradient` | GSAP ScrollTrigger gradient with pinned, scrubbed scene transitions. |
| [`layout/PinnedHero.tsx`](./layout/PinnedHero.tsx) | `PinnedHero` | Subpage hero pinned over the long gradient while its colours change. |

## UI primitives

| File | Components | Purpose |
| --- | --- | --- |
| [`ui/CtaLink.tsx`](./ui/CtaLink.tsx) | `CtaLink` | The shared outline CTA button: `default`, `inverse` or `accent` colours, network, email or custom icon. |
| [`ui/DragScroller.tsx`](./ui/DragScroller.tsx) | `DragScroller` | Draggable, keyboard-scrollable horizontal row with edge fades (timeline, schedule). |
| [`ui/CursorCapsule.tsx`](./ui/CursorCapsule.tsx) | `CursorCapsule` | Labelled capsule that follows the pointer in place of the cursor. |
| [`ui/ProfileCard.tsx`](./ui/ProfileCard.tsx) | `ProfileCard` | Person card; with a resume link it shows the "Open resume" cursor capsule. |
| [`ui/ScheduleDay.tsx`](./ui/ScheduleDay.tsx) | `ScheduleDay` | Static 2:3 day card listing each event's description. |

## Page-focused components

| File | Components | Purpose |
| --- | --- | --- |
| [`pages/DisivionTable.tsx`](./pages/DisivionTable.tsx) | `DivisionTable` (default export) | Competition division draw or winner table. |
| [`pages/discoverITItems.tsx`](./pages/discoverITItems.tsx) | `Bento`, `BentoText`, `TourBento`, `CaptureITBanner`, `CaptureITCard`, `CaptureITPosts`, `OverviewMap` | DiscoverIT content cards, banners, posts, and map embed. |
| [`pages/sponsorItems.tsx`](./pages/sponsorItems.tsx) | `MobileButtons`, `SponsorBanner`, `SponsorOverviewRibbonText`, `SponsorOpCards` | Sponsor navigation, overview, and opportunity cards. |

## Admin components

| File | Components | Purpose |
| --- | --- | --- |
| [`admin/SignInSubmitButton.tsx`](./admin/SignInSubmitButton.tsx) | `SignInSubmitButton` | Login submit button that switches to a pending spinner during form submission. |
| [`admin/AdminWorkbookEditor.tsx`](./admin/AdminWorkbookEditor.tsx) | `AdminWorkbookEditor` (default export) | Admin workbook import, editing, and export interface. |

## Replicants and consolidation notes

- **Confirmed duplicate:** `ImgButton` is defined in both [`ImgButton.tsx`](./ImgButton.tsx) and [`buttons.tsx`](./buttons.tsx). They serve the same image-link-card role but have different sizing/layout behavior and accepted image types. Prefer one canonical implementation and migrate its call sites before deleting either.
- **Related navigation variants:** `NavList` and `NavListMobile` render the same link data for desktop and mobile, but their hover/tap interaction differs. They are parallel implementations rather than exact duplicates; consider sharing their data/types and link rendering if the navigation is next to be refactored.
