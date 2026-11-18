# Ticket 04 — QA checklist

- [ ] Matches `01_home.pdf` at 1440px and 390px (hero, intro, quick links, leadership, welcome, mosaic, coming up, teaser)
- [ ] Hero shows the school's theme text and reference from the current school year
- [ ] Remove the hero photo in the DB: fallback hero renders
- [ ] Empty school: matches `01_home-empty.pdf` (no empty headings or bands)
- [ ] A pinned announcement shows the notice strip (`02_home-pinned-notice.pdf`)
- [ ] An expired or past item never appears in "Coming up", even on a stale build
- [ ] No two adjacent sections share a background colour
- [ ] `[bracketed]` placeholder text renders in the placeholder style
- [ ] Keyboard-only: all links and buttons reachable, visible focus ring
- [ ] Lighthouse mobile ≥ 90 in every category
