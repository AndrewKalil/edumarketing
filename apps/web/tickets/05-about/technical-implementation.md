# Ticket 05 — Technical implementation

- `EmptyNote` component (props: `message`, optional `action`), copy strings in `~constants/copy.ts` keyed by section (`ABOUT_REASONS_EMPTY` …) taken verbatim from §13.1 of the design system.
- Leadership: staff `people` with roles principal, vice principal, senior master, lead teacher, ordered by role rank then `sortOrder` (`sortLeadership` in `~utils`), name via `getPersonDisplayName`, title via `getPersonTitle` (domain package).
- History: milestones in `sortOrder`; years displayed as written (placeholders allowed).
- `WidePhoto` renders a 16:9 `PhotoFrame` with alt from the media; decorative images get `alt=""`.
- Page head: `quote` item present → 7/5 split with `ThemeQuote`; absent → 12-column head.
- Anchor links: `id` on each section; `scroll-margin-top` equals masthead height.

## Tests
Full data; each promised section empty → EmptyNote; no quote → 12-column head; decorative photo → empty alt; anchors exist; leadership order; axe.
