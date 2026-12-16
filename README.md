# Goodkind: Local Business Service Portal

Arrowstack Web Development Internship, Project 1.

A responsive web portal where customers discover home services, submit an enquiry and track the status of their request in real time. Staff use a dedicated dashboard to review enquiries, issue quotes, schedule appointments and update request stages. Goodkind is a fictional company and all data is simulated.

## Features
**Customers**
- **Service discovery:** 13 localised home services (prices in Nigerian naira ₦) with category filter tabs and live keyword search
- **Enquiry submission:** Client-side validation with accessible error messages, Nigerian phone number checks, indicative starting-price preview, one-click reference copy and generated reference IDs (e.g. `GK-4821`)
- **Request tracking:** Lookup by reference + email showing status banner, 5-stage journey timeline with timestamps, confirmed appointment, agreed quote, recent-request memory on the device and 30-second auto-refresh
- **Supporting pages:** Help centre (accordion FAQ), About, Contact, Privacy and custom 404 page
- **Accessibility & responsiveness:** Mobile, tablet and desktop layouts (`360px`–`1280px+`), semantic HTML, skip-to-content link and keyboard focus states

**Staff**
- **Staff dashboard (`/admin.html`):** Protected by Supabase email/password authentication with show/hide password toggle and logout confirmation dialog
- **Request management:** Filter by status (`Active`, individual stages, `All`), search by reference/name/email/title, update status, quote (₦) and appointment, advance stages with validation rules, or delete requests with confirmation

## Demo for reviewers
- **Tracking page (`track.html`):** Reference `GK-1048`, email `ada@example.com`
- **Staff dashboard (`admin.html`):** Login details are shared privately with the mentor and are not stored in this repository.

## How to run locally
1. Clone or download this repository.
2. Open the folder in VS Code and install the **Live Server** extension.
3. Right-click `index.html` and select **Open with Live Server**.

No build step is required. The site connects to a hosted Supabase backend, so an active internet connection is needed.

## Setting up your own database (to reproduce)
1. Create a free project at [supabase.com](https://supabase.com).
2. In **SQL Editor**, run `docs/database.sql` (creates the `requests` table, row-level security policies, `create_request` and `track_request` RPC functions, and the `GK-1048` demo record).
3. In **Authentication → Providers**, disable public sign-ups, then create a staff user under **Authentication → Users** (check *Auto Confirm User*).
4. In `js/data.js`, set `SUPABASE_URL` and `SUPABASE_KEY` to your project's URL and anon/publishable key.

## Project structure
```text
index.html, enquiry.html, track.html        Customer journey pages
admin.html                                  Staff dashboard
about.html, help.html, contact.html,
privacy.html, 404.html                      Supporting pages
css/style.css, css/pages.css                Design system and page layouts
js/data.js                                  Services, stages, Supabase client and data functions
js/layout.js                                Shared header and footer navigation
js/app.js, enquiry.js, track.js, admin.js   Page-specific logic
images/                                     Service card photographs
docs/                                       Requirements, decision log, work log, test evidence, limitations, database.sql
evidence/                                   Test screenshots and Lighthouse audit evidence

## Technology
HTML5, CSS3, Vanilla JavaScript (ES6+), Supabase (PostgreSQL, Auth, RPC & Row-Level Security), and Git/GitHub.

## Security approach
- **Private table access:** Direct `SELECT` on `requests` is blocked for anonymous users via Row-Level Security (RLS). Customers interact only through `create_request` and `track_request` RPC functions, returning a record only when both reference and email match.
- **Authenticated staff actions:** Reading all requests, updating stages/quotes/appointments and deleting records require an authenticated Supabase Auth session.
- **No exposed secrets:** Public sign-up is disabled, and only the public Supabase URL and anon/publishable key are used in `js/data.js`.

## Documentation & evidence
- [Requirements](docs/requirements.md)
- [Decision log](docs/decision-log.md)
- [Work log](docs/worklog.md)
- [Test evidence](docs/test-evidence.md)
- [Limitations and next steps](docs/limitations-and-next-steps.md)
- [Database schema (`docs/database.sql`)](docs/database.sql)
- Screenshots & audit captures in `evidence/`

## Known limitations
See [docs/limitations-and-next-steps.md](docs/limitations-and-next-steps.md). Key items: file attachments are validated client-side but not uploaded to cloud storage, no automated email/SMS notifications are sent, public tracking lookups are not rate-limited, and staff accounts are created manually.

## Credits
Service photographs sourced from Unsplash/Pexels/Pinterest under free-to-use licences.