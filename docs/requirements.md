# Requirements: Goodkind Service Portal (Project 1)

## Stakeholders
- **Primary:** customers of a home-services company who want to find a service, send an enquiry and know the status of their request.
- **Secondary:** the company's support team, who receive enquiries and answer "where is my request?" questions.

## Problem statement
Customers struggle to find the right service, to describe a job clearly, and to see progress without calling. This creates repeated support contacts and uncertainty.

## Decision enabled
A customer can choose a service and commit to an enquiry with confidence; the company can see structured enquiries instead of unstructured calls.

## Inputs and outputs
- **Inputs:** service choice, job title and description, area, preferred timing, contact details, optional file.
- **Outputs:** a unique request reference, a status timeline, appointment and quote details.

## Success metrics
| Metric | Target |
|---|---|
| Time to submit an enquiry | Under 2 minutes |
| Tracking | Status visible using only reference + email |
| Layout | Usable at 360 px, 768 px and 1280 px widths |
| Invalid input | Every invalid field shows a clear message; nothing invalid is saved |

## Scope
**In scope:** services discovery, enquiry, tracking, supporting pages, responsive and accessible UI, deployment.
**Out of scope:** online payments, staff login and admin dashboard, real email/SMS notifications, real file storage.

## Handbook features and status
| Required feature | Status | Evidence |
|---|---|---|
| Responsive layout (mobile/tablet/desktop) | Built, to be tested | test-evidence.md T10 |
| Accessible navigation and form states | Built, to be tested | T11 |
| Client-side validation and clear errors | Built, to be tested | T1-T4 |
| Reusable components and semantic HTML | Built (`layout.js` header/footer; semantic landmarks) | code review |
| Deployment and performance review | Not started | T12-T13 |

## Acceptance criteria
- All handbook features above are complete and mapped to evidence.
- A mentor can run the project using the README alone.
- Tests are documented and known issues are disclosed in `limitations-and-next-steps.md`.

## Constraints and assumptions
- Simulated company and simulated data only; no real customer data.
- Assumption: customers have a modern browser and an email address.
- Prices are indicative starting prices in naira (₦).
