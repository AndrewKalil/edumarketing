# Sunland site 08 — Technical implementation

- `EmptyNote` component (props: `message`, optional `action`), copy strings in `src/constants/copy/` keyed by section (`ABOUT_REASONS_EMPTY` …) taken verbatim from §13.1 of the design system.
- Leadership: staff `people` with roles principal, vice principal, senior master, lead teacher, ordered by role rank then `sortOrder` (`sortLeadership` in `~utils`), name via `getPersonDisplayName`, title via `getPersonTitle` (domain package).
- History: milestones in `sortOrder`; years displayed as written (placeholders allowed).
- `WidePhoto` renders a 16:9 `PhotoFrame` with alt from the media; decorative images get `alt=""`.
- Page head: 7/5 split with `ThemeQuote` for the watchword.
- Anchor links: `id` on each section; `scroll-margin-top` equals masthead height.

## Services
`about` (reasons, history, principles).

## As built
- `EmptyNote` already takes `title` and `text`; copy lives in `src/constants/copy/about.ts`.
- `ThemeQuote`, `StaffCard` (square portrait, initials tile when there is no photo) and the four sections live in `pages/AboutPage/`.
- The wide photo is the site's own file (`/images/home/beach.jpg`) in a `Photo` with the hero ratio; there is no `WidePhoto` or `PhotoFrame`.
- Leadership order is `getStaffLeaders` in `~utils`.
- The page head quote is fixed copy, so the "no quote" layout is not built.
