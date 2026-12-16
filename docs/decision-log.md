# Decision Log

## 2026-11-27: Use the Goodkind design
Switched from an earlier prototype (Brightnest, archived in a separate repository) to the Goodkind layout. It covers the full end-to-end journey (discover, enquire, track) across desktop and mobile viewports, mapping directly to the Project 1 scenario.

## 2026-11-27: Plain HTML, CSS and JavaScript, no build tools
The Arrowstack handbook lists HTML/CSS/JS as a core stack and allows documented alternatives. Dropping Vite/npm removed build/tooling risk under a tight deadline and lets any mentor run the site immediately with VS Code Live Server or Netlify static hosting.

## 2026-11-27: Single data layer in `js/data.js`
All persistence calls were isolated in `js/data.js` (`createRequest`, `findRequest`, `listRequests`, `updateRequest`, `deleteRequest`), making it possible to migrate from browser `localStorage` to Supabase PostgreSQL without rewriting page UI logic.

## 2026-11-27: Shared header and footer in `js/layout.js`
Injecting the header and footer from one module keeps navigation, active-page `aria-current` states and mobile menu behavior consistent across all 9 HTML pages without a frontend framework.

## 2026-11-27: Nigerian localisation
Localised pricing in Nigerian naira (`₦`), Nigerian mobile number validation (`070/080/081/090/091` or `+234`), `Area / city` location input and locally relevant services (generator servicing, AC installation & servicing, security & CCTV).

## 2026-11-28: Dedicated repository for Goodkind
Created a clean repository with structured `docs/` and `evidence/` folders to keep history and submission deliverables easy to audit.

## 2026-11-29: Supabase PostgreSQL, RPC functions and Row-Level Security
Replaced `localStorage` with Supabase so requests persist across devices and sessions. Denied public `SELECT` access on `requests` via RLS and exposed only `create_request` and `track_request` RPC functions so customers can only view a request when both reference and email match.

## 2026-11-29: Staff dashboard (`/admin.html`) with Supabase Auth
Added a staff-only dashboard (intentionally omitted from the main header nav and marked `noindex`) protected by Supabase email/password authentication with public sign-ups disabled, plus stage validation rules (requiring a quote before advancing past stage 0 and an appointment before stage 2).
