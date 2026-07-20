# PROMKLOD Website — Updated Structure

## Main pages
- `index.html` — Home and interactive hero
- `about-us/` — Concise About page
- `packages/` — Package comparison
- `baby-nest/`, `baby-bloom/`, `baby-dream/`, `baby-choice/` — Package detail pages
- `contact/` — Consultation form that opens the visitor’s email app
- `faq/` — Frequently asked questions
- `privacy-policy/` — Privacy information
- `404.html` — Not-found page

## Hero popup items
The home-page hero contains 8 responsive hotspots: crib, changing table, nursing chair, storage, décor, skincare, daily essentials and diaper care. Hotspot positions are calculated against the actual `object-cover` crop, so they stay attached to the room image across desktop sizes. On mobile, visible points can be tapped.

## Images
Large PNG files were converted to semantic WebP assets to improve loading speed while keeping the original visual style.

## Contact form
No server endpoint was supplied. The form therefore opens `mailto:hello@promklod.com` transparently and does not pretend to save or submit data to a database. Replace the email address in `index.html`, `contact/index.html`, `components/footer.js`, and `privacy-policy/index.html` if needed.
