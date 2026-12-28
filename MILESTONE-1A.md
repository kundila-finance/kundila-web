# Kundila Milestone 1A · Local preview

Built 14 routes in app/(public), app/(auth) and app/(portal). Shared layout, tokens, components and synthetic records live in app/layout.tsx, globals.css, ui.tsx, interactive.tsx and data.ts. Replaced starter page and removed starter favicon. Public assets include Inter and Manrope with OFL licences and temporary Unsplash photos (1486406146926-c627a92ad1ab, 1497366754035-f200968a6e72, 1477959858617-67f85cf4f1df). Existing stack and repository retained. All workspace source was untracked at intake.

ESLint, tsc --noEmit and Next production build passed after route and import fixes. All 14 public preview paths returned HTTP 200 with the preview notice. Headless Edge checked home, login, overview, transactions and deposits at 390 and 1440 CSS pixels without horizontal overflow. Mobile navigation, slide change, pending filter and simulated deposit review worked. Checks used DOM measurements. Full visual, accessibility and device testing remains open.

Run npm run dev locally. Auth fields are disabled. All account and admin routes are public simulations. No secrets or external services required. The legacy portal was inaccessible.

Next checkpoint is client review of branding, photography, copy, contact and legal details and account workflows. Confirm custody, limits, provider choices and approval rules before backend planning.

## Future Vercel preview

After authorisation, commit and push reviewed sources to the intended private repository. Import the root in the chosen Vercel account using the Next.js preset, npm ci and npm run build. Configure restricted preview access and omit production credentials. Verify the preview URL on desktop and mobile, including notices and sample data, before sharing. Launch requires separate approval.

## Milestone 1A · Visual acceptance fixes

Updated app/globals.css and app/interactive.tsx. The white and navy focus bands have 15.3:1 mutual contrast. Mobile navigation closes on focus exit and restores toggle focus on Escape. The mobile subtitle is 11px. Dashboard actions use two columns on small screens, records align amounts and statuses, and the desktop portal grid keeps the sidebar level with the footer.

ESLint, tsc --noEmit and production build passed once each. The build retained 14 application routes. Headless Edge measured home, dashboard, deposits, withdrawals, transactions and admin at 320, 390 and 1440 CSS pixels without horizontal overflow. Both desktop request footers ended at 900px in a 900px viewport. At both mobile widths, Space opened public and dashboard menus, Tab reached links, Escape restored toggle focus and tabbing out closed the panel. Expanded state matched visibility. Desktop keyboard focus showed a 3px navy outline.

Local captures are in %TEMP%/Kundila-1A-fixes/review.zip. Keep a copy for review before temporary storage is cleared. Screen readers and physical devices remain untested. Ready for an authorised restricted design preview pending client review. No integrations, deployment or publication performed.
