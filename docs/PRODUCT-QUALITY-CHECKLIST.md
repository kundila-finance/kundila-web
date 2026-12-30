# Product Quality & Launch Checklist
**Shared engineering standard — Kundila Finance and DemandPoint**  
Version 1.0 · 29 December 2026

Use this as a living checklist in `docs/` of each repository. It is a baseline for design, implementation, staging and release—not a claim that either project has met these requirements. Assign owners and record test evidence. Apply requirements only where relevant to the agreed scope; record N/A and why. Legal and regulatory items require the relevant business owner's and qualified advisers' approval.

## How to use

- **P0 (launch blocker):** applicable security, privacy, accessibility of critical flows, correctness, and operational readiness requirements. Do not enable a real workflow until its blockers are verified.
- **P1 (quality):** implement during the relevant feature milestone; fix before acceptance, or document an agreed exception.
- **P2 (enhancement):** defer deliberately if outside scope or not essential.
- Statuses: Not started / In progress / Implemented / Verified / Blocked / N/A. Do not equate implemented with verified.
- For each feature, record expected behaviour, test evidence, environment, commit, outstanding risks, and acceptance. Reuse unchanged verification evidence; retest affected paths and relevant regressions after changes.
- Do not use live customer data or real money in previews or staging. Separate environments and provider modes; keep production actions off until authorised.

## A. Visual design, navigation and responsive layout (P1)
- [ ] Use a coherent design system: semantic tokens, typography, spacing, borders, surfaces, colour and component states.
- [ ] Give each public page a deliberate composition, not repeated template cards; prefer purposeful photography and useful content.
- [ ] Separate marketing, authentication, customer application and admin layout shells. No public navbar/footer in authentication or dashboards; retain essential app navigation and unobtrusive auth help/legal links.
- [ ] Implement responsive navigation, mega menus where warranted, route-aware active states, focus, Escape and outside-click behaviour.
- [ ] Ensure all buttons and links lead to meaningful actions; no dead or misleading interactions.
- [ ] Maintain a clear H1, readable hierarchy, responsive line lengths, and useful page titles.
- [ ] Verify 320px, 390px, tablet and desktop widths; test zoom, orientation, touch and actual devices.
- [ ] Eliminate broken images, clipped content, overlap, horizontal overflow, layout shifts and unexpected empty areas.
- [ ] Use consistent loading, empty, error, success and disabled visual states.
- [ ] Make scroll cues functional; support accessible anchor navigation, sticky-header offsets and reduced motion.
- [ ] Preserve user position when appropriate (e.g. returning from a detail view); never trap native scrolling.
- [ ] Provide consistent hover, pressed, focus-visible, active and selected states without reliance on hover alone.

## B. Loading, feedback and perceived performance (P1)
- [ ] Use geometry-matched skeletons for real pending content to avoid layout shift; no artificial delays or fake financial values.
- [ ] Avoid indefinite skeletons; transition to a retry/error state when the request fails or times out.
- [ ] Mark loading regions accessibly; avoid repetitive announcements of each skeleton.
- [ ] Show contextual button loading and disable only the action being submitted; prevent duplicate requests.
- [ ] Provide clear empty, no-results, filtered-empty, unauthorised, offline and unavailable-service states.
- [ ] Display inline success/error feedback and persistent status when a toast would disappear too quickly.
- [ ] Use concise, actionable error messages and a retry or recovery path.
- [ ] Distinguish stale/cached data from fresh data; do not silently display stale balances as authoritative.
- [ ] Provide progress feedback for uploads and longer-running operations, with cancellation where safe.
- [ ] Use progressive rendering, request deduplication and appropriate caching rather than global spinners.

## C. Forms and native autofill (P1; critical validation and privacy P0)
- [ ] Use semantic forms, actual inputs, correct labels, names, types, and meaningful autocomplete attributes.
- [ ] Support password managers and native autofill: username/email, current-password, new-password, one-time-code for appropriate flows; use password/email/tel and inputmode where appropriate.
- [ ] Use browser autofill for ordinary contact/address fields; do not automatically populate sensitive KYC or financial details.
- [ ] Allow paste, password visibility toggle, appropriate keyboard and Enter submission; don't fight native password managers.
- [ ] Clearly identify required/optional fields, formats, constraints and consent where needed.
- [ ] Validate sensibly on blur/submission; provide accessible field errors, error summary and focus when helpful.
- [ ] Revalidate on the server; client validation is never an authority.
- [ ] Preserve non-sensitive input after recoverable errors or navigation; never persist passwords, OTPs, identification documents or raw payment credentials in browser storage.
- [ ] Provide multi-step progress, Back/Next, safe draft recovery, and a review step for critical submissions.
- [ ] Confirm irreversible/disruptive operations; allow correction before submission.
- [ ] Use secure file upload controls: size/type validation, safe file naming, content inspection, private access, and clear progress/failure feedback.
- [ ] Do not enable real credential or identity capture in demonstration-only builds.

## D. State, caching and optimistic UI (P1; integrity/privacy P0)
- [ ] Separate local UI state, server state, form drafts and URL state; prefer existing architecture to unnecessary state libraries.
- [ ] Persist harmless preferences, filters and selected tabs; use URL search parameters for useful shareable filter state without sensitive data.
- [ ] Scope drafts and caches to the authenticated user; clear sensitive/session-specific state on logout, account switch, and expiry.
- [ ] Where persistence is appropriate, use safe expiry, explicit recovery and discard controls; sensitive drafts require approved secure server storage.
- [ ] Avoid optimistic success for payments, withdrawals, balances, settlements, KYC decisions, escrow, refunds or admin authorisation. Display pending/submitted/processing until server confirmation.
- [ ] Use optimistic UI only for low-risk reversible actions (e.g. favourites or local preference toggles), with rollback, retry and reconciliation on failure.
- [ ] For messages, preserve a unique client ID and pending/failed state; reconcile against acknowledgement and avoid duplicates.
- [ ] Handle retries, race conditions, stale responses, cancellation and out-of-order updates.
- [ ] Show conflicts or updated availability rather than overwriting newer server state.
- [ ] Preserve useful user state on reconnect and restore without bypassing access checks.
- [ ] Never fabricate data to mask network failure; preserve authoritative source and timestamps.

## E. Error handling and resilience (P0 for critical flows, P1 otherwise)
- [ ] Provide route-level error boundaries and helpful 404/500 pages with recovery actions.
- [ ] Standardise API errors and safe client messages; don't expose stack traces, secrets or private data.
- [ ] Handle network disconnects, slow responses, timeouts, rate limits, unavailable providers and expired sessions.
- [ ] Use bounded retries with backoff for safe operations; use idempotency keys and server reconciliation for sensitive writes.
- [ ] Provide explicit 401/403 states and safe sign-in/recovery, preserving only safe return paths.
- [ ] Handle partial success and unknown outcomes without telling the user a transaction failed or succeeded prematurely.
- [ ] Log errors using safe correlation IDs; redact personal data, financial details and secrets.
- [ ] Verify recovery from interrupted navigation, refresh, browser back, offline/reconnect and duplicate taps.

## F. Accessibility (P0 critical access; P1 broader verification)
Target WCAG 2.2 AA for web interfaces; verify applicable criteria, not merely an automated score.
- [ ] Use semantic landmarks, headings, labels and appropriate native controls.
- [ ] Keyboard access to all functions; visible focus and logical tab order.
- [ ] Provide accessible dialogs/menus with correct focus management, Escape and focus restoration.
- [ ] Ensure sufficient text, control and focus contrast; do not communicate state solely through colour.
- [ ] Provide meaningful image alt text; decorative images have empty alt text.
- [ ] Give accessible names to icon-only controls; descriptive links/buttons.
- [ ] Announce validation, loading, completion and important changes in appropriate live regions.
- [ ] Support reduced motion, text resizing and responsive reflow; avoid flashes and forced motion.
- [ ] Ensure usable tap targets, spacing, zoom, screen-reader reading order, and accessible charts/tables.
- [ ] Test keyboard-only, screen readers, touch devices and critical journeys; automated accessibility scans supplement manual checks.

## G. Security, authentication and authorisation (P0)
Use OWASP ASVS as a verification baseline and tailor to risk.
- [ ] Document threat model, trust boundaries, sensitive assets and role/permission matrix.
- [ ] Enforce server-side authentication and authorisation for every protected action and record; deny by default.
- [ ] Test direct-object access and cross-account/role isolation, including private files.
- [ ] Use maintained password hashing, secure sessions, appropriate MFA/step-up authentication for sensitive roles/actions.
- [ ] Protect password reset, account verification, account enumeration, credential stuffing and session expiry/revocation.
- [ ] Where cookie sessions are used, use appropriate Secure, HttpOnly, SameSite flags and CSRF protection.
- [ ] Validate and sanitise untrusted input, prevent injection/XSS, safely render rich content and prevent open redirects.
- [ ] Review security headers, TLS, CORS and CSP; allow only necessary origins and integrations.
- [ ] Rate limit authentication, public endpoints, expensive requests and sensitive operations.
- [ ] Keep secrets server-side and out of source, bundles, logs and documentation; rotate and scope credentials.
- [ ] Apply dependency audits and patches; track third-party licences.
- [ ] Secure upload/storage, signed access, malware controls where warranted, and retention/deletion.
- [ ] Restrict and audit privileged actions; maintain tamper-resistant event records.
- [ ] Encrypt sensitive data in transit and at rest as appropriate; minimise access.
- [ ] Keep staging isolated and use synthetic data; restrict design previews and admin access.
- [ ] Conduct risk-based security tests and remediate critical findings before launch. Independent audit only if separately agreed/required.

## H. Privacy, legal, consumer treatment and trust (P0 where applicable)
These items require business/legal review. A generated policy or checklist does not guarantee compliance or eliminate liability.
- [ ] Identify the legal entity, verified business details, contact, support and complaint channels.
- [ ] Publish a truthful privacy policy reflecting actual collection, purposes, lawful bases, recipients/processors, retention, rights and contact channels.
- [ ] Publish accurate terms and conditions, scope of services, obligations, fees and limitations approved by the business.
- [ ] Inventory cookies/local storage/SDKs; document cookies and preferences accurately.
- [ ] Obtain appropriate consent and manage withdrawal for non-essential tracking where required; do not add a useless banner or make necessary service conditional on optional consent.
- [ ] Use purpose-specific consents where required; record version and time when appropriate. Don't use bundled/pre-ticked consent for optional processing.
- [ ] Collect only necessary data; define retention, deletion and access control.
- [ ] Review analytics/tracking and third-party embeds for data flows, opt-in requirements and performance.
- [ ] Review processor agreements, data transfers and third-party access where applicable.
- [ ] Implement applicable user data rights and request handling; establish verified support procedures.
- [ ] Assess whether DPIA, registration or other privacy obligations apply; document approvals.
- [ ] Publish appropriate refund/cancellation/dispute policies and process; distinguish marketplace returns/refunds from brokerage withdrawals, reversals and fees.
- [ ] Do not invent testimonials, reviews, awards, return figures, licences, business claims or regulatory endorsements.
- [ ] Use licensed/original image, font, icon and content assets; retain attribution and permissions.
- [ ] Communicate pricing, fees, restrictions, risks and delivery terms transparently.
- [ ] Review applicable Nigerian laws and relevant sector obligations with qualified advisers; assess other jurisdictions if serving them.
- [ ] Ensure accessible interaction and understandable copy; review all twenty screenshot topics plus other risks specific to the product.
- [ ] Establish data incident handling, escalation, breach assessment and notifications as applicable.
- [ ] Obtain documented client/business approval of final policies and disclosures before launch.

## I. Performance, SEO and platform quality (P1; deployment correctness P0)
- [ ] Measure real load and interaction performance (LCP, INP, CLS); set project budgets and test on slower networks/devices.
- [ ] Optimise responsive images, dimensions, formats, fonts, lazy loading and critical assets; prioritise hero assets.
- [ ] Minimise JavaScript, avoid unnecessary dependencies and heavy animations; code-split when useful.
- [ ] Use pagination, search, filtering and appropriate query indexes for growing data.
- [ ] Define cache freshness and invalidation; never put private account data in public or shared caches.
- [ ] Use meaningful public metadata, canonical URLs, sitemap and structured data if accurate.
- [ ] Exclude private pages/previews from public indexing; noindex/robots is not access control.
- [ ] Verify redirects/404s; avoid broken internal links and console errors.
- [ ] Test major browsers and mobile platforms supported by the project.
- [ ] Establish monitoring for availability and performance; measure before optimising.

## J. Financial and transactional integrity (P0 where relevant)
- [ ] Treat the server as source of truth for all monetary values, entitlements and transaction status.
- [ ] Use explicit currency and exact monetary representation (minor units or suitable decimal types); avoid floating-point money calculations.
- [ ] Make funds movement idempotent; implement duplicate/replay prevention and concurrency controls.
- [ ] Verify provider webhooks (signature and event identity) server-side; reconcile amount, currency, reference and destination.
- [ ] Do not mark payment successful based solely on browser/client redirect.
- [ ] Define allowed state transitions, pending/failed/reversed outcomes, reconciliation and support escalation.
- [ ] Use a consistent ledger/audit trail appropriate to the product; review balancing/invariants and guard against double counting.
- [ ] Handle retries and unknown outcomes by checking authoritative status before repeating a payment/payout.
- [ ] Confirm fees, limits, beneficiary verification, settlement rules and refunds/reversals with business/provider.
- [ ] Require appropriate permissions and approvals for high-risk actions, and audit who approved what and when.
- [ ] Test sandbox and failure scenarios (duplicates, delayed events, insufficient funds, incorrect references, interrupted requests).
- [ ] Never store raw card data; use approved provider-hosted flows when relevant; verify payment-provider responsibilities and applicable compliance scope.
- [ ] Reconcile settlements, balances and ledger against provider/bank records before enabling real funds.

## K. Testing, operations and release gates (P0 for critical paths)
- [ ] Version-controlled code and migrations; safe rollback and review process.
- [ ] Separate development, staging and production configurations, data, keys and provider accounts.
- [ ] Maintain environment-variable examples without secrets; document setup and deploy procedures.
- [ ] Run lint, type checks, build, and risk-based unit/integration/end-to-end tests after affected changes; no meaningless repeated runs.
- [ ] Test happy paths, invalid inputs, access isolation, concurrency, retries, failure/recovery and boundary cases.
- [ ] Verify on physical devices and assistive technologies, especially sign-in, money, KYC and marketplace purchase journeys.
- [ ] Verify fixtures contain synthetic data and do not leak into production.
- [ ] Set up monitoring, alerting, backups and tested restoration, with appropriate retention and log redaction.
- [ ] Define support ownership, incident response, provider outage procedures and manual fallback.
- [ ] Record release commit, environment, feature flags, acceptance evidence, unresolved defects and rollback steps.
- [ ] Require approval before deploying real authentication, provider calls, financial actions or production domain changes.
- [ ] Define handover and ongoing maintenance responsibilities; don't silently add contractual scope.

## L. Kundila-specific acceptance requirements
- [ ] Keep all 14 current routes and demo-only behaviour during design review. No real authentication/payment/KYC collection or market features in preview.
- [ ] Preserve integrated hero and navigation, responsive accessible mega menu, and public-page editorial art direction.
- [ ] Remove the hero's location label; improve scroll-to-explore; repair missing imagery; modernise About/Services and other inner public pages.
- [ ] Separate public marketing, auth, customer and admin layouts; no public navbar/footer in auth or app layouts.
- [ ] Keep the dashboard useful: available funds, unsettled funds, recorded investment costs, verification and transaction states clearly distinguished.
- [ ] Confirm brokerage regulatory status, approved service claims, customer fund custody, provider approvals, AML/KYC obligations, transaction limits, approvals, record-keeping and risk disclosures with Kundila and its advisers.
- [ ] Use authoritative balances and auditable transaction/settlement records; no optimistic funds movement or approval.
- [ ] Preserve agreed exclusions: direct stock buying/selling, order routing, live market data, automated brokerage integrations, real-time valuation, native apps, extra gateways/providers, advanced compliance automation, independent audits and ongoing maintenance. Handle scope additions through written agreement.
- [ ] Keep demo admin and customer links clearly labelled and access-restricted where required. In production, enforce server-side access regardless of visible links.
- [ ] Confirm brand, imagery, terms, privacy notices and service copy with the client.

## M. DemandPoint-specific acceptance requirements
- [ ] Verify client/artisan/vendor/admin roles and record isolation across service bookings, products, spaces, chat and media.
- [ ] Use optimistic favourites/preferences and pending chat messages where safe; never optimise escrow, orders, booking confirmation, stock availability or payment outcomes into false success.
- [ ] Preserve safe booking/cart/search/filter drafts with availability and price revalidation before checkout.
- [ ] Confirm availability and booking conflicts server-side; prevent duplicate bookings and verify payment/expiry transitions.
- [ ] Verify product inventory, order and cancellation/refund flows, delivery fees and seller/purchaser protections.
- [ ] Require private attachment controls, participant-only chat access, replay protection and cleanup on failed operations.
- [ ] Verify push consent, preferences, account/device binding, expiry, retry and safe logout/account switching; honour notification settings.
- [ ] Keep push dispatch disabled until explicit approval and staging/device acceptance (existing project-specific gate).
- [ ] Distinguish verified reviews from other content; implement moderation/complaint processes and review claims.
- [ ] Minimise location collection; avoid exposing exact user locations and unsupported arrival-time estimates; future discovery features remain scoped separately.
- [ ] Keep web/mobile experiences consistent, preserve native autofill and accessibility, and test physical devices.
- [ ] Preserve accepted staging checkpoints; do not alter production or unrelated modules to implement this checklist.

## Sources and reference standards
- Nigeria Data Protection Act 2023 (NDPC official): https://ndpc.gov.ng/wp-content/uploads/2024/03/Nigeria_Data_Protection_Act_2023.pdf
- NDPC General Application and Implementation Directive 2025: https://ndpc.gov.ng/wp-content/uploads/2025/03/NDP-ACT-GAID-2025-MARCH-20TH.pdf
- SEC Nigeria registered operator directory: https://sec.gov.ng/for-investors/find-a-registered-operator/
- FCCPC complaint handling: https://fccpc.gov.ng/consumers/complaint-handling/
- W3C Web Content Accessibility Guidelines overview: https://www.w3.org/WAI/standards-guidelines/wcag/
- OWASP Application Security Verification Standard: https://asvs.owasp.org/

## Acceptance record template
| Requirement / feature | Priority | Status | Owner | Commit / environment | Evidence | Open issue / decision |
| --- | --- | --- | --- | --- | --- | --- |
| | | Not started | | | | |

