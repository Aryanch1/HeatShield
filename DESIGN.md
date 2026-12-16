# HeatShield - Design

Design source of truth for HeatShield. Figma design file pending approval: the Figma file "HeatShield - Daily App" will be created when the Figma approval is granted; until then this DESIGN.md is the source of truth for tokens, screens and flow.

## Identity: sun arc instrument panel

HeatShield looks like a field instrument for a hot day: pale sand, burnt orange for danger and action, deep slate for shade and trust, amber for the sun itself. The home screen leads with a sun arc data hero, then the hourly heat timeline.

- Layout structure: instrument home - typographic headline ("Beat the heat, on schedule."), sun arc hero card with four big numbers (feels like, risk, shade minutes, water cups), condition steppers, activity chips, then hourly window cards. Wide screens cap content and put steppers in two columns.
- Navigation: flat slate BOTTOM DOCK (Today | Plan | Coach | Settings) with an amber active pill. No top tabs, no floating pill bar. History and Help live inside Settings. Deliberately unlike LendLoop top segmented tabs.
- Hero treatment: data hero, an SVG sun arc that fills and a sun that climbs as feels like heat rises. No photo hero, no card stack, no overlapping sheet.
- Card shapes: sharper 18px radius instrument cards; peak heat windows tinted amber; detail opens with a slate or burnt orange banner.
- Display font: Space Grotesk 700 via @expo-google-fonts/space-grotesk, a new family for this app (LendLoop used Outfit, FoodBridge Plus Jakarta Sans).
- Palette: burnt orange #D9480F primary, deep slate #164E63 secondary, amber #F59E0B sun accent, sand #FFF6E9 ground, ink #1C1917.
- Refresh motif: a sun climbing its arc over a shade line (header sun button on web, pull to refresh on native).

## Tokens

- Colors: ground #FFF6E9, groundDeep #FDEBD2, paper #FFFFFF, coral #D9480F, coralDeep #7C2D12, coralSoft #FDEBD2, teal #164E63, tealDeep #0B2E3D, tealSoft #D7EDF5, marigold #F59E0B, ink #1C1917, inkSoft #57534E, ok #15803D, warn #B45309, error #B91C1C, line rgba(217,72,15,0.20).
- Type: Space Grotesk 700 for display (36/50), titles (24) and big numbers; system sans for body (15/22), captions (12) and labels (11, letterspaced).
- Spacing: 8 point grid (4/8/16/24/32/48). Radii: cards 18, sheets 36, inputs 14, pills fully round.
- Shadows: soft slate tinted card shadow; primary CTA carries a burnt orange glow shadow.
- Glass: any frosted surface uses the two layer structure, outer view carries background and shadow, inner overflow hidden view clips the blur layer, so Android never paints a hard plate.
- Buttons: primary = orange to slate gradient pill with glow and a spring press (scale 0.95, light haptic); secondary = plain paper pill; chips pop with a scale bounce when selected; loading shows bouncing dots.

## Screen inventory and flow

1. Splash: sand ground, sun mark, app name.
2. Welcome (gate): sun mark, headline, intro, then exactly four options: Continue with Google; Create account (display name, email, password, confirm with match check); Log in (email and password) with Forgot password (reset email); Continue without an account (guest, per visit only).
3. Today home: headline + sun refresh button, sun arc hero with four big numbers and the plan steps, temperature and humidity steppers, activity chips, break plan button, hourly timeline with category chips and DEMO window cards, disclaimer. Empty state for an empty category.
4. Window detail: banner with risk and feels like, what the window means, break guidance, warning signs, Mark shade break done (moves to Plan), Ask the coach, disclaimer. Missing window empty state.
5. My break plan: sun summary that climbs with checked windows, water cup logger (8 cups), checklist of all windows with done state, save plan to history, coach link. Reuse banner from history.
6. Heat coach: kind chips (My heat plan, Shade and breaks, Message my crew), temperature, humidity, activity, optional name and note, Build button with bouncing dots; result card with DEMO or LIVE AI badge, the plan and worth knowing tips. The app never sends the message.
7. History: windows viewed, breaks checked and coach drafts, each tappable to reuse with the change highlighted where it lands; clear history in Settings.
8. Settings / profile: signed in profile (avatar, display name edit, email, sign in method, password reset, sign out) or guest account card routing to Welcome; heat day summary; history list with reuse and clear; help and about with the version read from app config.
9. Help: questions and answers in glass cards, disclaimer up top.
10. Empty and error states: empty category, missing window, no history yet, accounts not configured (welcome and settings, guest mode works fully).

## Transition and animation plan

- Gate: until auth state is ready (authStateReady awaited) a plain sand screen shows, so a restored session never flashes the Welcome screen.
- Navigation: stack slide from right; dock switches are instant with a haptic tap, the active segment filling amber.
- Sun arc: the arc fill and sun position move with the feels like value as steppers change.
- Lists: cards rise and fade in with a spring, staggered by index.
- Press: every tappable springs to about 0.95 and settles; chips pop to 1.12 then back when selected.
- Refresh: the sun climbs while refreshing; content settles with a spring when it ends.
- Coach: bouncing dots while the plan builds; the result card fades and rises in.
- History reuse: the reused window card is highlighted with an orange border and a banner, so the change is seen where the user is looking.
- Break flow: marking a break done on the detail screen moves straight to My break plan.

## Responsive plan

Driven by useWindowDimensions breakpoints:
- Under 600dp: single column, full width cards, bottom dock.
- 600 to 840dp: content capped at 620, steppers side by side.
- 840 to 1280dp: content capped at 980, two column steppers.
- 1280dp and up: centred shell capped at 1080.
No horizontal scrolling, tap targets at least 44px, nothing clipped under system bars.

## Self check: quality and distinctness

LendLoop: cream #FFF8F0, coral #E4572E and teal #0F766E, Outfit, top segmented tabs, card stack hero, 24px cards, loop ring refresh.
FoodBridge: cream #FFF7ED, pine and marigold, Plus Jakarta Sans, solid pine bottom dock with centre action, basket cards.

| Screen | Premium quality (of 10) | Distinctness vs LendLoop (of 10) | Notes |
| --- | --- | --- | --- |
| Welcome | 8 | 9 | Same proven gate flow, fully re skinned: sand, sun mark, Space Grotesk. |
| Today home | 9 | 10 | Sun arc data hero + bottom dock + 18px instrument cards share nothing with the card stack board and top tabs. |
| Window detail | 9 | 9 | Risk banner with break guidance and warning signs; LendLoop detail is a lendable item. |
| My break plan | 9 | 10 | Sun summary, water cups and a break checklist; no LendLoop analogue. |
| Heat coach | 8 | 9 | Condition shaped plan or crew message with DEMO / LIVE AI badge. |
| History | 8 | 8 | Shared pattern, re skinned and re worded for windows and breaks. |
| Settings | 8 | 8 | Standard profile system in the new identity. |
| Help | 8 | 8 | Glass question cards in orange, slate and sand. |

No screen could be mistaken for LendLoop: different ground, palette, font, navigation chrome (flat slate bottom dock vs top segmented tabs), home structure (sun arc instrument vs card stack board), card radius (18 vs 24) and refresh motif (sun climbing vs loop ring closing).
