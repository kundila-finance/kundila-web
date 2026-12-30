# Milestone 1B · Visual acceptance checkpoint

Local branch `design/ui-v2` shares its base with local main and origin/main. Work remains uncommitted. The comparison uses the existing 1A screenshots and the local 1B production build. The live preview was inaccessible during the initial review.

## Design changes

- Retained the installed stack, navy and green palette, local typefaces, visible simulation notice and 14 routes. The revised wordmark and navigation, service cards and account preview use existing Lucide icons and original inline graphics. The homepage controls cycle through cash, unsettled funds and investment cost. The cash-flow graphic is illustrative. It displays no return or live price.
- Customer overview separates available and unsettled funds and groups four account actions. The transaction grid keeps dates under descriptions and aligns amounts and status labels. Compact rows hide decorative icons below 375 px. Investment records retain units and cost.
- Admin shows synthetic activity counts, a read-only verification queue and searchable, filterable records. Shared styles refine login, registration, recovery, verification and sample transfer requests.
- Retained two-tone keyboard focus, mobile menu focus exit and Escape handling. Motion observes reduced-motion preferences. Disabled credential fields, local simulations and synthetic records remain in place. No new dependency, backend, provider, domain or deployment changes.

## Verification

Ran each once after refinement. ESLint (npm run lint), TypeScript (tsc --noEmit) and the production build (npm run build) passed. The build listed 14 application routes.

Headless Edge on the production build checked all 14 routes at 320, 390 and 1440 CSS pixels. All 42 combinations displayed a heading and preview notice with no horizontal page overflow. Customer, transaction and admin dates remained on one line clear of their icons. No enabled credential fields or submission forms appeared. The 320px hero cycled through the three sample views without overflow.

Reviewed the home, customer overview and admin screenshots at all three sizes. Balances, actions, dates and badges fit the mobile layouts. Desktop records keep their dates together. The 320px footer uses a separate line for the admin link. Baseline accessibility checks are carried forward from 1A. Physical device and assistive technology review remain open.

[Side-by-side comparison](review-1B/review.html) contains all nine pairs. Original PNGs in review-1B use before- or after- followed by width and home, dashboard or admin.

## Review decisions

Confirm the proposed wordmark, homepage copy and illustrative graphic, service descriptions and contact details. Confirm the terminology for available and unsettled funds and the verification workflow. All screens remain demonstration-only. Await visual approval before any repository publication or deployment.

## Revised 1B · Editorial visual review

This revision supersedes the preceding visual direction. It remains local and uncommitted on the existing design branch. The previous 1A report and original 1B evidence are retained.

### Changes

- Integrated the public header into a full-width, Lagos-inspired bridge illustration. Added self-hosted Newsreader regular and italic variable fonts with their OFL licence. The generated bridge and portrait are illustrative assets. Neither depicts a verified office, employee or client.
- Grouped company and service links into keyboard-operated disclosures with descriptive links, a desktop portal feature and a scrollable mobile accordion. Existing customer routes and the exit link remain available. Retained the preview notice, two-colour focus indication and reduced-motion handling.
- Replaced the public card grid with an introduction, portrait and numbered service index. The portal sample switches between balances, activity and holdings using existing synthetic records. The closing contact and FAQ links lead into a homepage-only wordmark footer.
- Refined the customer sidebar, balance hierarchy, investment units, amount alignment and status treatments. Preserved sample account actions, filters and demonstration-only screens. No external integration, new dependency or production configuration change.

### Targeted evidence

- ESLint on app passed. The local production build completed its TypeScript check and generated all 14 application routes. A concurrent standalone tsc --noEmit exited with TS6053 while Next regenerated the included .next/types files. Its result remains inconclusive. Run that check serially after generation at the next authorised validation window.
- Edge review covered the revised homepage, expanded Services navigation and customer account overview at 1440, 390 and 320 CSS pixels. No horizontal document overflow was measured. Tab reached the first stockbroking link. Escape closed the panel and returned focus to the active desktop trigger or mobile toggle. Company navigation opened with Space and closed on focus exit. All four service fragments resolved to section IDs. The three demo information views switched correctly. Reduced motion removed the tested transitions and animations.
- The review caught an overcropped mobile portrait, an oversized public wordmark in the shared footer and a transaction icon taking a separate line at 320px. Corrected the image sizing and CSS specificity. The final two CSS selector changes were checked on the local development server at all three dashboard widths. Homepage and menu captures came from the local production build. The build predates those final CSS-only corrections.
- [Open the self-contained gallery](review-1B/visual-review.html). Nine full-resolution PNGs are in review-1B with the revised- prefix, width and home, menu or dashboard suffix. Older comparison files describe the superseded concept.

### Visual approval pending

Review the editorial wordmark, generated imagery, hero copy, menu terminology and account summary hierarchy. Contact details and legal copy remain provisional. Physical-device and screen-reader checks remain open. Stop here for feedback. No commit, push, merge, deployment or domain changes.

## Milestone 1B — Public pages and application shells · visual review

**Status:** Local, uncommitted on the existing design branch. This section supersedes the previous visual review for affected screens. No deployment, production configuration change or external service integration. [Open the gallery](review-1B/quality-review.html). Full-size local evidence uses the quality- prefix in review-1B. Keep these screenshots out of application commits.

### Scope and acceptance criteria

Applied docs/PRODUCT-QUALITY-CHECKLIST.md sections A–L to the preview. The unrelated marketplace section M is out of scope. Acceptance is for visual review only.

- Public site: retained the integrated bridge artwork and display type. Removed the hero location caption. The explore link uses a native fragment and labelled focus target, with CSS scrolling and a finite cue animation under normal motion only. The editorial treatment extends to About, Services, FAQ and Contact. The latter retains provisional contact information. The two menu groups have distinct local imagery, route context, a visible keyboard state and motion preferences.
- Services portrait: the original local file decoded at 940 × 1200 and returned HTTP 200. The reported missing file could not be reproduced locally. Bundled the portrait with an explicit size, eager low-priority loading and an architectural fallback. Kept its visibility independent of scroll animation. Confirmed normal rendering in captures and simulated a blocked primary request to exercise the fallback. Remote cache and live-host asset behaviour have not been verified.
- Shells: the root retains the preview notice, skip link and no-index metadata. Public, auth, customer and admin use separate App Router layouts. Auth has a home link and help, preview privacy and terms links. Customer navigation and the read-only admin header replace marketing navigation. Authentication inputs are labelled, named, typed and disabled with role-appropriate autocomplete. There is no working credential submission.
- Dashboard: balances distinguish available and unsettled amounts. The investment rows show units and recorded cost. Monetary columns use equal-width digits, clear statuses and compact mobile rows. No real account or identity information is used.
- UI state: only allowlisted preview views and transaction status choices are restored from the URL. Clearing filters removes the status. Free text stays in component state. The demo preference switches immediately with no remote write. No passwords, OTPs or identity details are persisted. Deposits and withdrawals open a reversible local review with an explicit no-change message. Financial and verification states remain synthetic.
- Feedback: added route loading placeholders and Suspense fallbacks with no fabricated balances or artificial delay. Empty search results offer a clear reset. A route error boundary offers retry and home navigation. Unknown URLs have a recovery page. No backend-specific response has been simulated as authoritative.

### Evidence for this revision

- ESLint on app passed. The local Next production build passed, including TypeScript, and preserved all 14 application routes. Standalone tsc --noEmit passed serially after type generation, resolving the earlier standalone-check uncertainty.
- Headless Edge, local build: all 14 routes at 320 and 1440 CSS pixels, ten affected views at 390 and six at 768. Across 44 combinations there was no measured horizontal document overflow, lost page heading, missing preview notice or public navigation in restricted shells. These checks cover layout and disabled fields; they do not certify WCAG conformance.
- Keyboard and focus: the homepage anchor changed the hash and moved focus to the introduction. Reduced motion returned native auto scrolling and no cue animation. Checked disclosure opening, mobile Tab to the first service, Escape and focus restoration, Company focus exit and outside click. Verified a service deep link, FAQ legal fragments and the 404 recovery view.
- Interaction: the sample information view changed in the page address. The pending filter survived reload. Searching for a non-match did not add text to the URL. Clear restored all five fixtures. Reviewing a sample withdrawal indicated that no funds moved.
- Visual follow-up: targeted development-server checks after the build confirmed the grouped auth help links across the reviewed sizes and the new tablet bridge crop. The final changes after the build were CSS only. The gallery mixes production and those updated local captures. Menu captures show the scrollable navigation at the top of its viewport.

### Outstanding acceptance and ownership

- Design and QA: physical devices, screen readers, cross-browser coverage, zoom, impaired networks, timed loading/error recovery and performance measurement are still open. Route error recovery and skeleton timing need fault-injection or throttled checks before broader acceptance.
- Business and counsel: approve company details, offices, contact channels, editorial imagery, brand and service copy, privacy, support, fees, terms and risk disclosures. The preview information is provisional.
- Backend and security milestones: server-controlled authentication, reset delivery, verified roles, session isolation, server validation, rate limits, approved identity workflows, private uploads, protected drafts and expiry, provider timeouts, safe retries, idempotency, ledger reconciliation and independent authorization remain pending. Check responsive forms, accessible errors, native autofill, offline recovery and real server confirmations only in an authorised test environment. No live workflows or administrative decisions are enabled. Routes remain public mockups. Restricted access and release controls are prerequisites to any external review.

Await design feedback. No commit, push, merge or deployment.

## Milestone 1B · Targeted shell, heading and colour review

Local visual checkpoint on the existing design branch. Retains the Milestone 1A baseline and all prior uncommitted work. This supersedes older navy and oversized-footer captures. [Open the current offline gallery](review-1B/carbon-review.html). The gallery contains 22 images with per-screen downloads, including homepage, isolated footer, login, registration, recovery, customer account and admin preview. Source PNGs use the carbon- prefix.

### Change record

- Authentication shared a footer element with global marketing selectors and estimated the notice's height. The previously reported dark area was absent in the initial local login capture, but that capture still had an 85px footer. Removed the footer element and global footer selectors. A viewport-height flex layout now measures the notice naturally. The root, body and auth wrapper share ivory. Help, privacy and preview terms sit directly under the disabled form.
- Removed the shared eyebrow pseudo-elements on editorial and application pages. The labels, typographic hierarchy, focus states and structural rules remain.
- The public layout owns the compact corporate footer. It uses the existing wordmark, company description, service index, company and support information, account previews and legal fragments. Contact points to the existing page pending approved details.
- The former navy and night roles now share #101010 through the carbon, text and dark surface tokens. Related muted foregrounds, shadows and image overlays use neutral tones. The emerald, mint, ivory, white and transaction status colours remain distinct. No image asset, typeface, credential handling, financial logic or integration changed.

### Acceptance evidence

- Edge on a local server: all 15 footer destinations resolved with HTTP 200. Each of the four service fragments and both preview legal fragments had a matching target. Confirmed public footer rendering across the five public pages. No public footer on any authentication, customer or admin route.
- Desktop 1440px and mobile 390px and 320px checks covered homepage, login, account opening, password recovery, customer overview, admin and representative public headings. No measured horizontal page overflow. The decorative pseudo-elements were absent. The desktop customer navigation and balance surfaces and the public and admin dark surfaces computed to rgb(16,16,16).
- Short screen check at 320 × 540: on each auth route the three help/legal links were reachable, all inputs remained disabled and the root, body and shell computed to the same ivory. The bottom of the shell aligned with the viewport at the end of scroll.
- Sampled solid-colour contrast: white on carbon 19.03:1, muted footer copy on carbon 10.91:1, carbon on ivory 17.71:1 and green on ivory 5.42:1. Footer focus used a 3px mint outline with 14.12:1 contrast. The gallery uses local development-server captures with browser tooling suppressed.

### Final checks and approval boundary

After the targeted checks, npm run lint, standalone tsc --noEmit and npm run build each ran once in sequence and passed. The production route list includes all 14 application routes plus the framework 404. The serial TypeScript check resolves the older concurrent type generation issue. No live contact details or additional corporate claims were added. Mobile testing was browser emulation. Physical-device, assistive-technology and business approval remain open. Local only. No commit, push, merge or deployment.

## Milestone 1B | Client-side shell regression and preview header

**Checkpoint:** Local working tree, 30 December 2026. No repository publication or deployment.

### Reproduction and diagnosis

- Reproduced both problems via actual links on the development server with React state preservation enabled. No manual refresh. In the 1440 px desktop reproduction the content viewport measured 1425 px. Leaving a directly opened customer dashboard for the homepage left the header at 242 px and the hero at x=242, width 1183 px. After login or registration the dashboard sidebar occupied the entire 1425 px and main started at y=597 px.
- Next.js Cache Components preserves inactive route segments using React Activity. A hidden customer header still matched body:has(.portal), placing the visible public layout in a two-column grid. A retained auth wrapper still matched body:has(.access) and changed the same body to a vertical flex container. The auth rule overrode the desktop grid at equal specificity because refinement.css followed globals.css. The hidden routes measured zero width and remained selector matches. The root imported all three stylesheets. No route-specific script assigned these layout styles to the document. Refresh discarded the retained segments.
- The development issue log showed a React hydration attribute difference on body, specifically data-new-gr-c-s-check-loaded and data-gr-ext-installed. These are Grammarly-injected attributes. The layout failures also reproduced in an extension-disabled Edge context with neither attribute. No hydration suppression was added. An independent browser favicon 404 was addressed with the existing brand bars as a local Next icon.

### Local fix

- Public, customer and admin route layouts each wrap their own children. The existing auth wrapper owns its flex column, ivory surface and viewport height. The customer shell alone establishes the desktop 242 px sidebar and flexible content column. App-specific styles target its own main. The shared document no longer selects layout from mounted route descendants. No route-cache change, reload, redirect, delay or runtime document mutation.
- Removed the global notice and its row assignments, hero height deduction and mobile menu offsets. Retained skip navigation, contextual preview language, read-only admin status, disabled auth forms, synthetic records and reversible financial simulations. All 14 paths remain unchanged.

### Verification evidence

- Clean-profile Edge via DevTools at 320, 390 and 1440 CSS px. Development and local production used the existing links, alternating route groups inside one document per width. No refresh during each run. Each sequence ran twice per width and environment. Both login and registration led from home to the customer dashboard and back home. Also exercised Home → Dashboard → Deposits → Withdrawals → Home and Home → Admin → Home. Used real browser history Back and Forward across these boundaries.
- All six completed width/environment runs passed. Each covered the starting state, 24 link transitions, nine Back transitions and nine Forward transitions. Production measurements cover 129 route states. Document time origin was stable and there was one document navigation per run. Customer main aligned with the 242 px sidebar at desktop and spanned the available width beneath the compact mobile header. The returned homepage spanned the full content viewport at x=0, even with three retained route trees. No visible cross-shell bleed, notice gap, enabled auth inputs or horizontal page overflow. No console errors, hydration warnings or uncaught exceptions captured in the clean runs.
- The interrupted development run initially stopped at a 320 px pointer step. That width passed the completed rerun with an unobscured click target check. Desktop and 390 px development results came from the preceding run. The app uses no timer for navigation. The browser extension warning can still occur in a profile where an extension modifies server markup before hydration.
- Targeted layout ESLint, standalone TypeScript and the fresh local production build all passed serially. The production build includes the 14 original application paths, the framework 404 and a local icon.
- [Before and after](review-1B/navigation/index.html) · [Production geometry and console log](review-1B/navigation/production-history.json) · [Completed 320 px development trace](review-1B/navigation/development-mobile-history.json). Desktop development evidence and the 390 px captures are in the same directory. Test records and captures remain local review evidence.
Preview acceptance handoff: retained route isolation and verified link and history checks in development and production at 320, 390 and 1440 px. Local screenshot evidence stays outside Git.
