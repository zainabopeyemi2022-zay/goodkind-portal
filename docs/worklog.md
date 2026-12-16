# Work Log

Project 1: Goodkind Local Business Service Portal (Arrowstack Web Development Internship)

## 2026-11-23
- Reviewed the Arrowstack 1-month internship handbook (3 projects, 100-point rubric) and scheduled milestones for Project 1.

## 2026-11-26 (Setup)
- Configured VS Code, Git, Supabase and Netlify accounts.
- Initialized repository structure (`css/`, `js/`, `images/`, `docs/`, `evidence/`) and tested an initial prototype (Brightnest).

## 2026-11-27 (Core Customer Build)
- Switched to the Goodkind design and built `index.html`, `enquiry.html`, `track.html`, `about.html`, `help.html`, `contact.html`, `privacy.html` and `404.html`.
- Built shared header/footer navigation in `js/layout.js` and responsive styles in `css/style.css` and `css/pages.css`.
- Implemented category filtering and live search across 13 localized services in `js/app.js` and `js/data.js`.
- Implemented client-side validation, Nigerian phone number checks, starting-price previews and accessible error states in `js/enquiry.js`.

## 2026-11-28 (Documentation & Repository)
- Separated Goodkind into its own clean repository and drafted `README.md`, `requirements.md`, `decision-log.md`, `test-evidence.md` and `limitations-and-next-steps.md`.

## 2026-11-29 (Supabase Backend & Staff Dashboard)
- Migrated storage from `localStorage` to Supabase PostgreSQL with Row-Level Security and `create_request` / `track_request` RPC functions.
- Built `/admin.html` and `js/admin.js` with Supabase Auth login, password visibility toggle, logout confirmation, status tabs (`Active`, 5 stages, `All`), search, quote/appointment editing, stage progression validation and delete confirmation.
- Added reference copy button, stage history timestamps and 30-second auto-refresh on `track.html`.
- Resolved an `"Invalid path specified in request URL"` error caused by a malformed `SUPABASE_URL` in `js/data.js` and removed hardcoded credentials from `README.md`.

## Final QA & Submission
- Added service imagery across the service cards and aligned documentation (`privacy.html`, `requirements.md`, `decision-log.md`, `limitations-and-next-steps.md`) with the Supabase implementation.
- Execute final test checklist in `docs/test-evidence.md`, capture screenshots in `evidence/`, deploy to Netlify and record Lighthouse audit scores.