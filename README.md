# Goodkind: Local Business Service Portal

Arrowstack Web Development Internship, Project 1.

A responsive website where customers discover home services, send an enquiry and track the status of their request. Staff use a separate dashboard to update requests. Goodkind is a fictional company and all data is simulated.

**Live site:** [add your Netlify link here]

## Features
**Customers**
- Services list (13 services, prices in naira ₦) with category filter and search
- Enquiry form with client-side validation, accessible error messages, starting-price preview and a generated reference (e.g. `GK-4821`)
- Request tracking with reference + email: status banner, journey timeline with dates, appointment and quote
- Help centre, About, Contact, Privacy and 404 pages
- Responsive layout (mobile, tablet, desktop), semantic HTML, keyboard-friendly navigation, skip link

**Staff**
- Separate dashboard at `/admin.html` (not linked from public pages)
- Login with email and password (Supabase Auth), with show/hide password and logout confirmation
- Update each request's status (5 stages), quote and appointment

## Demo for reviewers
- Tracking page: reference `GK-1048`, email `ada@example.com`
- Staff dashboard: login details are shared with the mentor privately and are not stored in this repository.

## How to run
1. Clone or download this repository.
2. Open the folder in VS Code and install the **Live Server** extension.
3. Right-click `index.html` and choose **Open with Live Server**.

No build step is needed. The site connects to a hosted Supabase project, so an internet connection is required.

## Setting up your own database (to reproduce)
1. Create a project at supabase.com.
2. In **SQL Editor**, run `docs/database.sql` (creates the `requests` table, security rules, two functions and the demo request).
3. In **Authentication**, create a staff user (tick *Auto Confirm User*) and turn off public sign-ups.
4. In `js/data.js`, set `SUPABASE_URL` and `SUPABASE_KEY` to your project's URL and anon/publishable key.

## Project structure
```
index.html, enquiry.html, track.html   customer pages
admin.html                             staff dashboard
about.html, help.html, contact.html, privacy.html, 404.html
css/style.css, css/pages.css           styling
js/data.js                             services, statuses, Supabase connection and data functions
js/layout.js                           shared header and footer
js/app.js, enquiry.js, track.js, admin.js   page logic
docs/                                  requirements, decision log, work log, test evidence, limitations, database.sql
evidence/                              screenshots and validation evidence
```

## Technology
HTML, CSS, JavaScript (no framework). Supabase (PostgreSQL + Auth + row-level security). Git and GitHub. Netlify for deployment.

## Security approach
- Customers cannot read the `requests` table. They can only call `create_request` and `track_request`, and a request is returned only when the reference and email both match.
- Only logged-in staff can read and update all requests (row-level security).
- Public sign-up is disabled; staff accounts are created by an administrator.
- The Supabase URL and anon key in `js/data.js` are public by design. No secret or service-role key is used in this project.

## Documentation
- [Requirements](docs/requirements.md)
- [Decision log](docs/decision-log.md)
- [Work log](docs/worklog.md)
- [Test evidence](docs/test-evidence.md)
- [Limitations and next steps](docs/limitations-and-next-steps.md)

Photos from Unsplash/Pexels/Pinterest (free licence).

## Known limitations
See `docs/limitations-and-next-steps.md`. Main ones: no email notifications, uploaded files are not stored, no rate limiting on tracking lookups, and staff accounts are created manually.