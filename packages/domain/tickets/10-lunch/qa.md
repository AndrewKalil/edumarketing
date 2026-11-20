# Ticket 10 — QA checklist

- [ ] `pnpm -r typecheck` passes with the new lunch exports imported from `@edumarketing/domain` in admin
- [ ] `LunchItemKind` values match the DB enum `lunch_item_kind` exactly (main, side, drink, dessert, snack)
- [ ] `getLunchDayDate("2026-11-16", 3)` returns `"2026-11-18"`
- [ ] `getLunchDayStatus`: no-lunch with items is `NoLunch`; items only is `Served`; neither is `ToBeConfirmed`
- [ ] `getRepeatTargetMondays` from `2026-11-16` until `2026-12-02` returns `2026-11-23` and `2026-11-30`
- [ ] `until` in the same week as the source returns an empty list
- [ ] More than 26 target weeks throws
- [ ] `LUNCH_REPEAT_MAX_WEEKS` equals the limit in backend 09's repeat RPC
