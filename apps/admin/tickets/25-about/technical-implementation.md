# Ticket 25 — Technical implementation

Three `RepeaterCard` configurations in `AboutPage.constants.tsx` for `about_reasons` (`title` [blur], `body_md` [blur]), `history_items` (`year_label` [blur], `body_md` [blur]), `principles` (`title`, `body_md`). Markdown cells use a compact `MdEditor` variant (`rows={3}`) with the toolbar from §8.6.

## Tests
Add/edit/reorder/remove in each card with autosave and undo; blank required text is reported at publish; placeholder year accepted; Markdown toolbar limited to allowed elements; axe; 390px.
