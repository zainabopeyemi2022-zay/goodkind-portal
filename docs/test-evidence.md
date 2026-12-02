# Test Evidence

Project 1: Goodkind Service Portal

Run each test, write **Pass** or **Fail** under Result, add the Date, and save a screenshot in `/evidence` using the filename shown.

## Customer tests

| ID | Test | Steps | Expected | Result | Date | Screenshot |
|---|---|---|---|---|---|---|
| T1 | Empty enquiry | Submit the enquiry form with nothing filled | Error messages under required fields; focus moves to first error; nothing saved | | | evidence/t1-empty-form.png |
| T2 | Invalid email | Enter `abc` as email | "Enter a valid email" message | | | evidence/t2-invalid-email.png |
| T3 | Invalid phone | Enter `12345` as phone | Nigerian-number message | | | evidence/t3-invalid-phone.png |
| T4 | Valid enquiry saved to Supabase | Fill all required fields correctly and submit; then open Supabase Table Editor, `requests` | Confirmation shows a reference like GK-1234; the row appears in Supabase | | | evidence/t4-valid-enquiry.png |
| T5 | Track new request | Use the new reference and email on Track | Request shown at "Enquiry received" with its date | | | evidence/t5-track-new.png |
| T6 | Track demo request | GK-1048 + ada@example.com | In-progress request with appointment and quote in naira | | | evidence/t6-track-demo.png |
| T7 | Wrong details | GK-0000 + any email | "We couldn't find a request" message | | | evidence/t7-not-found.png |
| T8 | Right reference, wrong email | GK-1048 + wrong@example.com | "We couldn't find a request" (no data leaked) | | | evidence/t8-wrong-email.png |
| T9 | Filter and search services | Click a category; search "tap" | Matching services only; empty-state message when none | | | evidence/t9-filter-search.png |
| T10 | Quote link | Click "Get a quote" on a service | Enquiry opens with that service selected | | | evidence/t10-quote-link.png |
| T11 | Starting-price preview | Choose a service on the enquiry form | Starting price in naira appears under the field | | | evidence/t11-price-preview.png |
| T12 | Copy reference | After submitting, click "Copy reference" and paste somewhere | Button says "Copied"; pasted text equals the reference | | | evidence/t12-copy-reference.png |
| T13 | Service photos | Open the home page; also rename one image temporarily | Photos show with no layout jump; a missing photo leaves a soft purple block, not a broken icon | | | evidence/t13-service-photos.png |

## Staff tests

| ID | Test | Steps | Expected | Result | Date | Screenshot |
|---|---|---|---|---|---|---|
| T14 | Dashboard needs login | Open `/admin.html` in a private window | Only the login form shows; no request data | | | evidence/t14-login-required.png |
| T15 | Wrong staff password | Enter a correct email and wrong password | "Incorrect email or password." | | | evidence/t15-wrong-password.png |
| T16 | Staff login | Log in with the staff account | Dashboard shows the requests | | | evidence/t16-staff-login.png |
| T17 | Password eye toggle | Type a password and click the eye icon twice | First click shows the text, second hides it | | | evidence/t17-eye-toggle.png |
| T18 | Staff updates a request | Change status, quote and appointment, click Save changes | "Saved" appears; Track page shows the new status, quote and appointment | | | evidence/t18-staff-update.png |
| T19 | Timeline dates | After T18, look at the Track timeline | The new stage shows a date and time | | | evidence/t19-timeline-dates.png |
| T20 | Completed request | Set a request to "All sorted" | Track page badge says "Completed" and all steps are ticked | | | evidence/t20-completed.png |
| T21 | Cross-device update | Update a request on a laptop, then look it up on a phone | The phone shows the updated status | | | evidence/t21-cross-device.png |
| T22 | Logout confirmation | Click Log out, choose Cancel; then click again and choose OK | Cancel keeps you logged in; OK logs you out | | | evidence/t22-logout-confirm.png |
| T23 | Status filter | Click a status tab on the dashboard | Only requests at that status show; tab counts are correct | | | evidence/t23-status-filter.png |
| T24 | Dashboard search | Search by a reference, a name and an email | Matching requests show; "No requests match" when none | | | evidence/t24-dashboard-search.png |

## Security tests

| ID | Test | Steps | Expected | Result | Date | Screenshot |
|---|---|---|---|---|---|---|
| T25 | Table not readable without login | On the Track page (not logged in), press F12, Console, run `await db.from("requests").select("*")` | Returns an empty list, not request data | | | evidence/t25-table-private.png |
| T26 | Public sign-up disabled | On the admin page console run `await db.auth.signUp({email:"test@example.com",password:"Test12345!"})` | An error such as "Signups not allowed" (if a user is created, delete it in Supabase and turn sign-ups off) | | | evidence/t26-signup-disabled.png |
| T27 | No credentials in repository | In VS Code press Ctrl + Shift + F and search for the old staff password and `goodkind-staff` | No results | | | evidence/t27-no-credentials.png |

## Quality tests

| ID | Test | Steps | Expected | Result | Date | Screenshot |
|---|---|---|---|---|---|---|
| T28 | Responsive | View at 360 px, 768 px, 1280 px | No horizontal scrolling; menu button on mobile | | | evidence/t28-responsive.png |
| T29 | Keyboard | Tab through header, form and dashboard | Visible focus on every control; skip link works | | | evidence/t29-keyboard.png |
| T30 | Lighthouse | Run Lighthouse on the deployed site (Chrome DevTools, Lighthouse tab) | Record scores below | | | evidence/t30-lighthouse.png |
| T31 | Deployed site | Open the live URL on a phone | All pages load and the enquiry works | | | evidence/t31-live.png |
T32: After the enquiry, "Track my request" opens the Track page and shows the request.
T33: Visit the staff dashboard, then use Track. The lookup still works.
T34: Set a request to "All sorted". The badge says Completed.
T35: "Forget these" clears the saved list.
T36: Staff moves a request to the next step and the customer sees it within 30 seconds.
T37: Within 30 seconds the page updates by itself, or click Refresh now.
T38: Keep going through Visit confirmed (needs an appointment), Service in progress and All sorted. The badge turns into a dark Completed.
T40: The request leaves Active and appears under All sorted.

### Lighthouse scores (fill in after T30)
| Page | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| Home | | | | |
| Enquiry | | | | |
| Track | | | | |

## Issues found and fixes

| Date | Issue | Cause | Fix |
|---|---|---|---|
| 2026-11-29 | Enquiry failed with "Sorry, we couldn't send your enquiry"