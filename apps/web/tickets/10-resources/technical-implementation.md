# Ticket 10 — Technical implementation

`LunchMenu` takes the RPC JSON typed as `CurrentLunchWeek { label: LunchWeekLabel; week; days: LunchDay[] }` (type in `~services/lunch/lunch.types.ts`). Rendering rules in `LunchMenu.utils.ts`: weekday names via `Intl` in the school's timezone; today's column highlighted only when `label === current` and the local weekday matches; `price` formatted with the school's currency (add `currency` to school profile later; for now a constant `DEFAULT_CURRENCY_SYMBOL = "$"` flagged for confirmation).

Time-sensitive: `useCurrentLunchWeek()` refetches on mount and at midnight school time (a timeout computed with `domain` helpers); the build-time value is only the initial data.

## Tests
Current / weekend-next / weekend-last / none; no-lunch day; special item badge; dietary tags; book list grouping and order; uniform group with missing option image; payment methods list; axe.
