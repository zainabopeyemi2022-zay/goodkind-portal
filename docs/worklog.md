# Work Log

Project 1: Goodkind Local Business Service Portal (Arrowstack Web Development Internship)

## 2026-11-23
- Started internship planning: 3 projects (Service Portal, Event Registration Site, Knowledge Hub) and a 100-point rubric.
- Planned the schedule around the remaining days and decided to start with Project 1.

## 2026-11-26 (Day 1: setup)
- Installed and checked the tools: Node.js, VS Code, Git.
- Created the GitHub repository with `docs`, `evidence` and project folders.
- Tested a Vite starter and made the first push.
- Created Supabase and Netlify accounts.
- Began early Project 1 work under an earlier design (Brightnest).

## 2026-11-27
- Chose the Goodkind design (home, enquiry, tracking; desktop and mobile layouts) and archived the earlier work in a separate repository.
- Read the Arrowstack handbook and rubric for Project 1.
- Switched to plain HTML, CSS and JavaScript with no build tools, to reduce setup risk.
- Built the home page with services, category tabs and search.
- Built the enquiry page with client-side validation and accessible error messages.
- Built the tracking page with a status banner and journey timeline.
- Added About, Help, Contact, Privacy and 404 pages, with a shared header/footer (`layout.js`).
- Localised for Nigeria: prices in naira (₦), Nigerian phone validation, "Area / city" field, and services such as generator servicing, AC servicing and security/CCTV.
- Removed placeholder wording so the site reads like a real service website.

## 2026-11-28
- Created a separate repository for Goodkind with a clean history.
- Wrote the README, requirements, decision log, test plan and limitations document.

## 2026-11-29
- Built a staff dashboard (`admin.html`) so requests can move through all five stages (status, quote, appointment).
- Added a logout confirmation, a starting-price preview on the enquiry form, a "Copy reference" button and timestamps on the tracking timeline.
- Moved storage from browser `localStorage` to Supabase (PostgreSQL):
  - `requests` table with row-level security.
  - Customers use two database functions only (`create_request`, `track_request`), so they cannot read other people's requests.
  - Staff sign in with Supabase Auth; public sign-up is disabled and staff accounts are created by the administrator.
- Fixed an "Invalid path specified in request URL" error caused by a wrong Supabase URL in `data.js`.
- Added a show/hide eye toggle to the staff password field.
- Removed credentials from the README and replaced the staff password.

## Next
- Add service photos to the home page.
- Add status filter and search to the staff dashboard.
- Run all tests in `docs/test-evidence.md` and save screenshots in `evidence/`.
- Deploy to Netlify and run a Lighthouse performance review.
- Update `docs/` and prepare the demo.

Staff dashboard: Active tab, next-step button, validation, delete with confirmation. Track page: opens latest request, auto-refresh every 30 seconds.
Customers get status changes by checking the page. Next step: email or SMS notifications when staff change a status.

Connected Supabase, set up staff auth, added status filter and search, added service photos.