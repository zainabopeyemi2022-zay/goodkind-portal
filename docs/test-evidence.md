# Test Evidence

Run each test, fill in Result (Pass/Fail) and Date, and save a screenshot in `/evidence` using the filename shown.

| ID | Test | Steps | Expected | Result | Date | Screenshot |
|---|---|---|---|---|---|---|
| T1 | Empty enquiry | Submit the enquiry form with nothing filled | Error messages under required fields; focus moves to first error; nothing saved | | | evidence/t1-empty-form.png |
| T2 | Invalid email | Enter `abc` as email | "Enter a valid email" message | | | evidence/t2-invalid-email.png |
| T3 | Invalid phone | Enter `12345` as phone | Nigerian-number message | | | evidence/t3-invalid-phone.png |
| T4 | Valid enquiry | Fill all required fields correctly and submit | Confirmation with reference like GK-1234 | | | evidence/t4-valid-enquiry.png |
| T5 | Track new request | Use the new reference and email on Track | Request shown at "Enquiry received" | | | evidence/t5-track-new.png |
| T6 | Track demo request | GK-1048 + ada@example.com | In-progress request with appointment and quote in naira | | | evidence/t6-track-demo.png |
| T7 | Wrong details | GK-0000 + any email | "We couldn't find a request" message | | | evidence/t7-not-found.png |
| T8 | Filter and search | Click a category; search "tap" | Matching services only; empty-state message when none | | | evidence/t8-filter-search.png |
| T9 | Quote link | Click "Get a quote" on a service | Enquiry opens with that service selected | | | evidence/t9-quote-link.png |
| T10 | Responsive | View at 360 px, 768 px, 1280 px | No horizontal scrolling; menu button on mobile | | | evidence/t10-responsive.png |
| T11 | Keyboard | Tab through header and form | Visible focus on every control; skip link works | | | evidence/t11-keyboard.png |
| T12 | Lighthouse | Run Lighthouse on the deployed site | Record Performance, Accessibility, Best Practices, SEO scores | | | evidence/t12-lighthouse.png |
| T13 | Deployed site | Open the live URL on a phone | All pages load | | | evidence/t13-live.png |

## Issues found and fixes
(Record anything that failed and how you fixed it.)
