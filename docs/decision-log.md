# Decision Log

## 2026-11-27: Use the Goodkind design
Switched from an earlier design (Brightnest, kept in a separate repository) to the Goodkind layout. It covers the full journey (discover, enquire, track) in desktop and mobile layouts, which maps directly to the Project 1 scenario.

## 2026-11-27: Plain HTML, CSS and JavaScript, no build tools
The handbook lists HTML/CSS/JS as a recommended stack and allows documented alternatives. With limited time, removing Vite/npm cut setup risk and means a mentor can run the project by opening a file.

## 2026-11-27: One data layer in `js/data.js`
All storage goes through `createRequest()` and `findRequest()`. Today they use `localStorage`; they will be replaced with Supabase (PostgreSQL) calls without changing the pages.

## 2026-11-27: Shared header and footer in `layout.js`
One source for navigation and footer keeps all pages consistent and satisfies the "reusable components" requirement without a framework.

## 2026-11-27: Nigerian localisation
Prices in naira (₦), Nigerian phone validation, "Area / city" instead of postcode, and services relevant to Nigerian homes (generator servicing, AC servicing, security and CCTV).

## 2026-11-28: Goodkind gets its own repository
Separates this project's history and documentation from earlier work.
