# Requirements: Goodkind Service Portal (Project 1)

## Stakeholders
- **Primary:** Homeowners and tenants who want to discover reliable home services, submit an enquiry and track progress without calling for updates.
- **Secondary:** Goodkind's support and operations staff, who review incoming enquiries, assign quotes and appointments, and update request status.

## Problem statement
Customers struggle to find the right service, describe a home job clearly and see progress without chasing support. This causes repeated status enquiries and delays.

## Decision enabled
A customer can select a service, see indicative pricing and submit a structured enquiry with confidence; staff can manage requests in one dashboard and update customers without manual status calls.

## Inputs and outputs
- **Inputs:** Service choice, job title, detailed description, area/city, preferred timing, customer name, email, optional phone number, optional attachment check, and privacy consent.
- **Outputs:** A unique request reference (`GK-XXXX`), real-time tracking banner, 5-stage journey timeline with timestamps, confirmed appointment details and final quote in naira (₦).

## Success metrics
| Metric | Target |
|---|---|
| Time to submit an enquiry | Under 2 minutes |
| Self-service tracking | Status visible using only reference + email |
| Responsive layout | Usable with zero horizontal overflow at 360 px, 768 px and 1280 px |
| Input validation | Every invalid field displays an accessible error message; invalid submissions are blocked |

## Scope
**In scope:** Service discovery (13 services with category filters and search), enquiry submission with validation, reference + email tracking with 30-second auto-refresh, staff dashboard (`/admin.html`) with authentication and status/quote/appointment management, supporting pages (`About`, `Help`, `Contact`, `Privacy`, `404`), responsive/accessible UI and Netlify deployment.
**Out of scope:** Online payment processing, automated email/SMS notifications, persistent file storage in Supabase Storage, and public self-service staff registration.

## Handbook features and status
| Required feature | Status | Evidence |
|---|---|---|
| Responsive layout (mobile/tablet/desktop) | Complete | `css/style.css`, `css/pages.css`, `test-evidence.md` (T28) |
| Accessible navigation and form states | Complete | Skip link, ARIA states, focus management, `test-evidence.md` (T1, T17, T29) |
| Client-side validation and clear errors | Complete | `js/enquiry.js`, `js/admin.js`, `test-evidence.md` (T1–T3, T18) |
| Reusable UI components and semantic HTML | Complete | `js/layout.js` shared header/footer, semantic landmarks |
| Deployment and performance review | Ready for final capture | `README.md`, `test-evidence.md` (T30–T31) |

## Acceptance criteria
- All handbook features above are implemented and mapped to recorded test evidence in `docs/test-evidence.md`.
- A mentor can run the project locally using `README.md` or review the live Netlify deployment without undocumented steps.
- Security controls (RLS on `requests`, RPC-only public access, disabled public sign-up) are verified and documented.
- Known limitations and 10x scaling improvements are clearly disclosed in `docs/limitations-and-next-steps.md`.

## Constraints and assumptions
- Fictional company (`Goodkind`) and simulated data only; no real customer data is collected.
- Customers have a modern web browser, internet access and an email address.
- Prices are indicative starting prices in Nigerian naira (₦); final quotes are confirmed before work begins.