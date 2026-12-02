# Sunland site 08 — Technical implementation

- `EmptyNote` component (props: `message`, optional `action`), copy strings in `src/constants/copy/` keyed by section (`ABOUT_REASONS_EMPTY` …) taken verbatim from §13.1 of the design system.
- Leadership: staff `people` with roles principal, vice principal, senior master, lead teacher, ordered by role rank then `sortOrder` (`sortLeadership` in `~utils`), name via `getPersonDisplayName`, title via `getPersonTitle` (domain package).
- History: milestones in `sortOrder`; years displayed as written (placeholders allowed).
- `WidePhoto` renders a 16:9 `PhotoFrame` with alt from the media; decorative images get `alt=""`.
- Page head: 7/5 split with `ThemeQuote` for the watchword.
- Anchor links: `id` on each section; `scroll-margin-top` equals masthead height.

## Services
`about` (reasons, history, principles).
