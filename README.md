# Anthony Mark Lopez — Digital Solutions Landing Page

React + TypeScript + Vite lead-generation website. The service landing page was merged into main; Phase 0 changes are reviewed in a separate feature branch.

## Solutions

The homepage includes a Solutions menu, animated interactive branching diagram, solution cards, expanded Web Specialist preview, selected work, process, FAQs, and an inquiry form. Each main solution now has its own growth-focused page:

- `/solutions/ghl-automation` — GoHighLevel CRM, lead capture, workflow automation, and pipeline growth.
- `/solutions/web-development` — web development, WordPress, Shopify, custom web apps/PWAs, CRO, and integrations.
- `/solutions/graphic-design` — brand consistency, marketing creatives, and campaign communication.
- `/solutions/social-media-management` — content strategy, community engagement, and measurable traffic/inquiries.
- `/solutions/technical-support` — website reliability, troubleshooting, hosting, integrations, and ongoing maintenance.

Each detail page includes business challenges, growth mechanisms, suggested KPIs (not guarantees), deliverables, workflow, FAQs, related solutions, and a relevant consultation CTA.

## Routing & SEO

Routes are resolved by `shared/routes.ts`, with explicit Vercel rewrites for known solution paths and privacy. Unknown paths are not rewritten. No additional router dependency is required. The detail pages update the page title, description, and Open Graph tags client-side. **Note:** Client-side metadata updates are not equivalent to unique prerendered HTML for SEO/social crawlers; static prerendering or SSR should be added before a search-focused production launch.

## Automatic lead capture — Supabase + Resend (no paid domain required)

The homepage inquiry form sends a POST request to `/api/leads`, a Vercel Node.js Function. It never asks visitors to send an email manually. The submission is stored in Supabase first; notifications are an optional separate step.

### 1. Set up the portfolio Supabase project

Create a dedicated Supabase project for the portfolio. Review and run `database/portfolio_leads_setup.sql` in its SQL Editor. The script creates the private `public.portfolio_leads` table, the `public.portfolio_lead_rate_limits` table, and an access-restricted `claim_portfolio_lead_slot` function. Don't run this in an unrelated app database.

### 2. Choose an email mode

Set `RESEND_MODE` in your Vercel **Preview** environment.

| Mode | What happens | Domain needed? |
| --- | --- | --- |
| `off` | Leads are saved in Supabase. No email is sent. View submissions in Supabase Table Editor. | No |
| `testing` | Leads are saved in Supabase, and Resend attempts to notify **only the email address registered with your Resend account** using `onboarding@resend.dev`. No email goes to the visitor. | No |
| `verified` | Leads are saved; Resend attempts to email your chosen inbox and acknowledge the visitor. Requires a verified custom sending domain. | Yes |

Resend's shared test sender is for development only and is restricted to the account's own email address. It is **not a production email service**. If your Gmail is not the address registered in Resend, it cannot receive test-mode notifications. You can still use `off` and securely collect leads. You can switch to `verified` later without changing the database or form.

### 3. Set server-only Vercel environment variables

Open Vercel Project → Settings → Environment Variables. Use **Preview** only until launch is approved.

| Variable | Required for | Value |
| --- | --- | --- |
| `SUPABASE_URL` | all modes | `https://<project-ref>.supabase.co` |
| `SUPABASE_SECRET_KEY` | all modes | Server-only `sb_secret_...` key (never the public key) |
| `LEAD_HASH_SALT` | all modes | Random secret of at least 32 characters |
| `RESEND_MODE` | all modes | `off`, `testing`, or `verified` |
| `RESEND_API_KEY` | testing / verified | Resend sending API key |
| `LEAD_NOTIFICATION_EMAIL` | testing / verified | For `testing`, **exact email address registered in Resend**. For `verified`, your notification inbox |
| `RESEND_FROM_EMAIL` | verified only | Address on your verified domain |

All keys belong in Vercel's secret environment, **not in GitHub**. `RESEND_FROM_EMAIL` is intentionally ignored in testing mode. Redeploy the **development branch** after adding variables.

### 4. Verify end to end

Submit a test inquiry, check for a new row in **Supabase Table Editor → portfolio_leads**, and confirm the status. In `testing` mode, check the account email and Resend logs; acknowledgments are intentionally marked `skipped`. In `off` mode, both notification statuses are marked `skipped`. Do not assume that a completed request means email delivery was successful; check the recorded notification status.

**Security:** The Vercel server-only API validates input, requires consent, uses a hidden bot-trap, enforces rate limiting via an atomic Supabase function, and escapes outgoing email HTML. The tables have RLS enabled and no public read/write grants. Phase 0 adds Turnstile verification and a draft privacy notice. Review the notice and configure data retention before launch.

**Important:** These files set up the implementation; a dedicated Supabase project, database SQL, and Vercel credentials still need to be configured. Without the required Supabase variables, the endpoint returns a 503 error. No production deployment or domain changes have been made.

## Run locally

```bash
npm ci
npm run dev
npm run lint
npm run build
```

Test the homepage plus all five direct `/solutions/*` URLs, including refresh, browser back/forward navigation, responsive navigation, form preselection, and reduced-motion behavior.

## Deployment safety

Use a feature branch. Use preview deployments. Do not merge into `main` or change the live production domain until approved.

## Phase 0 release checklist

- Create a Cloudflare Turnstile widget for the preview and production hostnames. Set VITE_TURNSTILE_SITE_KEY (public), TURNSTILE_SECRET_KEY (private), TURNSTILE_HOSTNAMES (comma-separated exact hostnames) in Vercel. Production fails closed if server settings are absent; preview can omit all three for local tests. Never promote until a real preview inquiry passes. See https://developers.cloudflare.com/turnstile/get-started/server-side-validation/.
- Run database/phase0_security_audit.sql in the dedicated portfolio Supabase SQL editor and check security advisors; do not run on other projects. Existing setup SQL is unchanged.
- Confirm retention/deletion procedures, review the draft privacy notice, and schedule cleanup of expired rate-limit records before launch. Review CSP with actual preview network requests.
- Run npm ci, npm run lint, npm test, npm run build, npm run audit:deps. CI runs these on PRs. Test all five routes, /privacy, unknown HTTP 404, keyboard navigation, mobile layout and valid/invalid form requests; check stored lead and notification statuses. Vite alone does not serve the API; use a Vercel preview for end-to-end testing.

## Phase 1 — Portfolio 2.0

Adds /about, /portfolio, /contact, three /portfolio/:slug case studies and two specialist solution pages (/solutions/business-systems and /solutions/ai-integrations). New specialist pages map inquiries to the existing Web Specialist category, preserving the deployed database constraint. The professional-profile.txt download is a professional summary, not a verified chronological CV. Case studies do not claim measured business outcomes; Eagles-Wings uses a labeled illustrative graphic until a real screenshot is provided. No new dependencies or schema changes. Verify mobile navigation, all direct routes, contact preselection, live links and accessibility in preview before merging.

## Phase 1 portfolio expansion

Adds three WordPress websites and one Shopify website, with separate category filters, case-study routes, direct website links, homepage groupings and updated downloadable professional profile. Public descriptions for Glyph Consulting, Hiero Talent and Hope Johnson are based on their publicly accessible website content; Majia Lee could not be retrieved, so its entry is limited to confirmed WordPress development and its supplied URL. Website cards are labeled overviews, not screenshots. No database, environment or dependency changes.

## Phase 2 — Lead generation and conversion
The enhanced form supports multiple services, optional USD budget, timeline and project type. Legacy storage (default) includes these fields in the existing message; no schema change is required for that path. For structured columns and CRM delivery status, run database/phase2_lead_upgrade.sql in the **dedicated portfolio** project, audit grants/RLS, then set LEAD_STORAGE_MODE=structured. Never apply it to unrelated databases. Existing inquiries remain intact. The API uses a server-derived UUID based on the submission ID and validated payload to deduplicate identical retries atomically; a changed submission is a new inquiry. Duplicate requests do not resend email/CRM. Rate limiting still applies, and a failed downstream delivery must be reviewed manually; no automatic retry queue yet. Do not rotate LEAD_HASH_SALT during retry testing.
- Configure Turnstile and Supabase as in Phase 0. Verify valid and invalid submissions, consent, duplicate retry and row content in preview. Email uses the existing Resend modes.
- VITE_BOOKING_URL: optional HTTPS booking link. No link shown if absent; bookings take place with the external provider. No booking-completion event is claimed.
- GHL_MODE=on, GHL_PRIVATE_TOKEN, GHL_LOCATION_ID: optional HighLevel contact upsert, requires structured storage and contacts.write on the intended location. Check duplicate-contact settings and disable unrelated marketing workflows before enabling. No pipeline/opportunity creation, tagging or workflow enrollment. Leads are saved first and provider failures do not discard them. Review crm_status for failed/pending deliveries. See https://marketplace.gohighlevel.com/docs/ghl/contacts/upsert-contact/index.html.
- Optional aggregate analytics: run SQL upgrade, set PORTFOLIO_ANALYTICS=on and VITE_PORTFOLIO_ANALYTICS=on, redeploy. Counts page views, contact clicks, form starts and booking clicks; saved inquiries come from the leads table. No unique-user tracking, and events are rate-limited (30 per network fingerprint per hour) and may be blocked. No third-party analytics script. Use database/phase2_reporting.sql for read-only reporting. Establish retention and cleanup before enabling. Session-level UTM parameters are kept without visitor identifiers; do not put personal information in campaign URLs.
- Verify /thank-you and noindex, all old routes, mobile form, provider failure behavior, and privacy notice. Public access to the confirmation URL does not record a conversion.

## Phase 3 — Owner workspace and CMS foundations
Admin is disabled by default. Do not use another business's Supabase project. Apply portfolio_leads_setup.sql (if needed), phase2_lead_upgrade.sql, then database/phase3_admin_setup.sql on the dedicated portfolio database, review RLS/grants and run security advisors. No schema was applied remotely. Existing legacy closed leads are classified as lost for the initial stage backfill; review and correct won deals manually.
1. In Supabase Auth, create the single owner manually, confirm email, disable public signup, and copy the Auth user UUID. Set SUPABASE_PUBLISHABLE_KEY (server only for this app), ADMIN_OWNER_ID, PORTFOLIO_ADMIN=on in Vercel preview. Existing SUPABASE_URL, SUPABASE_SECRET_KEY and LEAD_HASH_SALT are required. Use HTTPS. Set LEAD_STORAGE_MODE=structured only after Phase 2 SQL is verified.
2. Visit /admin/login. Password sign-in uses Supabase Auth; every admin operation validates the current user against the configured UUID. The access token is kept in a Secure HttpOnly SameSite=Strict cookie scoped to /api/admin. Sessions expire after at most one hour; re-login is required (no refresh token stored). Origin checks, existing database rate limiter (8 login attempts/hour/network), no-store and service-role-only tables apply. No browser database keys or password storage. Supabase logout revokes refresh sessions; already issued JWTs may remain valid until expiration. Review Auth MFA before production rollout; MFA is not implemented by this release.
3. Test anonymous and non-owner denial, login/logout/expiry, lead listing, stage changes and activity, notes, tasks, visible-page CSV export, analytics, settings. Leads are paginated in groups of 50; search and export cover the loaded page, pipeline columns use the loaded page. Tasks list up to 200; notes/history up to 100 per lead. Overdue reminders are in-app labels, not scheduled notifications. No outbound messages or marketing are sent by the admin.
4. CMS: enable PORTFOLIO_CMS=on and VITE_PORTFOLIO_CMS=on after testing. Existing project descriptions/challenge/approach/outcome, service titles/subtitles/promises and home/about copy support plain-text drafts, explicit publish and reset. Public API only exposes allowlisted published values; it never returns drafts. Static repository defaults remain if no override or API failure. Public cache can take up to 60 seconds. New project/service creation, images, full page editing, SEO prerendering, automated reminders, proposals and full export are not implemented.
5. Production acceptance: test with disposable preview inquiries and both owner/non-owner test accounts, verify RLS and function execution grants, confirm live delivery and review retention. Only then enable production flags and verify the correct database. Do not paste private tokens/passwords into chat or commit them.
