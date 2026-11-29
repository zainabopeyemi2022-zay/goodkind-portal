# Goodkind: Local Business Service Portal

Arrowstack Web Development Internship, Project 1.

A responsive website where customers discover home services, send an enquiry and track the status of their request. Goodkind is a fictional company and all data is simulated.

## Features
- Services list (13 services, prices in naira ₦) with category filter and search
- Enquiry form with client-side validation, accessible error messages and a generated reference (e.g. `GK-4821`)
- Request tracking by reference + email: status banner, journey timeline and details
- Help centre, About, Contact, Privacy and 404 pages
- Responsive layout (mobile, tablet, desktop), semantic HTML, keyboard-friendly navigation

## Demo login for the tracking page
- Reference: `GK-1048`
- Email: `ada@example.com`

## How to run
1. Clone or download this repository.
2. Open the folder in VS Code and install the **Live Server** extension.
3. Right-click `index.html` and choose **Open with Live Server**. (Opening `index.html` directly in a browser also works.)

No build step or installation is needed.

## Project structure
```
index.html, enquiry.html, track.html   main pages
about.html, help.html, contact.html, privacy.html, 404.html
css/style.css, css/pages.css           styling
js/data.js                             services, statuses, and the data functions (createRequest, findRequest)
js/layout.js                           shared header and footer
js/app.js, enquiry.js, track.js        page logic
docs/                                  requirements, decision log, worklog, test evidence, limitations
evidence/                              screenshots and validation evidence
```

## Tech
HTML, CSS, JavaScript (no framework). Git for version control. Supabase (PostgreSQL) is the planned backend; see `docs/decision-log.md`.

## Documentation
- [Requirements](docs/requirements.md)
- [Decision log](docs/decision-log.md)
- [Work log](docs/worklog.md)
- [Test evidence](docs/test-evidence.md)
- [Limitations and next steps](docs/limitations-and-next-steps.md)

## Current status
Enquiries are currently stored in the browser (`localStorage`). They are not shared between devices. Moving this storage to Supabase is the next step.
