# CaseIT component catalog

Components used by one page live in that page's folder. Components shared across
pages live in `ui/`, and the site shell lives in `layout/`. Update this list when
adding, removing, or renaming a component.

## `ui/` (shared)

| File | Purpose |
| --- | --- |
| [`CtaLink.tsx`](./ui/CtaLink.tsx) | Outline CTA button: `default`, `inverse` or `accent` colours, with a network, email or custom icon. |
| [`FadeIn.tsx`](./ui/FadeIn.tsx) | Animated entrance wrapper. |
| [`LoadingSpinner.tsx`](./ui/LoadingSpinner.tsx) | Accessible loading indicator with a status label. |
| [`NetworkDecoration.tsx`](./ui/NetworkDecoration.tsx) | Decorative network artwork. |
| [`RevealImage.tsx`](./ui/RevealImage.tsx) | Image (or grey placeholder) whose gradient cover slides away on first view, with optional parallax. |
| [`DragScroller.tsx`](./ui/DragScroller.tsx) | Draggable, keyboard-scrollable row with edge fades. |
| [`PageLink.tsx`](./ui/PageLink.tsx) | Text link to another page. |
| [`ProfileCard.tsx`](./ui/ProfileCard.tsx) | Person card; with a resume link it shows the "Open resume" cursor. |
| [`CursorCapsule.tsx`](./ui/CursorCapsule.tsx) | Labelled capsule that follows the pointer in place of the cursor. |
| [`ScheduleDay.tsx`](./ui/ScheduleDay.tsx) | 2:3 day card listing each event. |
| [`SponsorCard.tsx`](./ui/SponsorCard.tsx) | Sponsor logo card. |
| [`OcImageCarousel.tsx`](./ui/OcImageCarousel.tsx) | Organizing committee image carousel (components preview). |
| [`cards.tsx`](./ui/cards.tsx), [`sections.tsx`](./ui/sections.tsx), [`typography.tsx`](./ui/typography.tsx) | Card, section and text building blocks. |
| [`useDismissOnOutsideClick.ts`](./ui/useDismissOnOutsideClick.ts) | Closes menus on outside click. |
| [`index.ts`](./ui/index.ts), [`tokens.ts`](./ui/tokens.ts) | Barrel export and design tokens. |

## `layout/` (site shell)

| File | Purpose |
| --- | --- |
| [`Header.tsx`](./layout/Header.tsx), [`Dropdown.tsx`](./layout/Dropdown.tsx) | Site header and navigation dropdowns. |
| [`MobileMenu.tsx`](./layout/MobileMenu.tsx) | Small-screen menu, including cookie settings. |
| [`Footer.tsx`](./layout/Footer.tsx) | Site footer. |
| [`PinnedHero.tsx`](./layout/PinnedHero.tsx), [`StickyGradientBackground.tsx`](./layout/StickyGradientBackground.tsx) | Subpage hero over the long gradient. |
| [`ClarityAnalytics.tsx`](./layout/ClarityAnalytics.tsx) | Cookie consent and opt-in Microsoft Clarity. Needs `NEXT_PUBLIC_CLARITY_PROJECT_ID` to track. |
| [`ComingSoon.tsx`](./layout/ComingSoon.tsx) | Placeholder page (currently unused). |

## Page folders

| Folder | Contents |
| --- | --- |
| [`home/`](./home) | Headline, statistics, scroll gradient, world map, story preview, sponsor preview (unused). |
| [`about/`](./about) | Intro, timeline, globe, organizing committee, hire our team, media gallery, sponsors (unused). |
| [`compete/`](./compete) | What competing involves, process, spotlights, bring your university. |
| [`event/`](./event) | Hero, welcome, schedule, field guide, sponsor tiers (unused). |
| [`join/`](./join) | Join page sections and data. |
| [`sponsor/`](./sponsor) | Sponsor page sections, tiers and cards. |
| [`contact/`](./contact) | Form, FAQ, quick info cards. |
| [`admin/`](./admin) | Workbook editor, notifications, sign-in controls, text input. |
