# Sunland site 07 — Technical implementation

`LunchMenu` takes the RPC JSON typed as `CurrentLunchWeek { label: LunchWeekLabel; week; days: LunchDay[] }` (type in `~services/lunch/lunch.types.ts`). Rendering rules in `LunchMenu.utils.ts`: weekday names via `Intl` in the school's timezone; today's column highlighted only when `label === current` and the local weekday matches; `price` formatted with the school's currency (add `currency` to school profile later; for now a constant `DEFAULT_CURRENCY_SYMBOL = "$"` flagged for confirmation).

Time-sensitive: `useCurrentLunchWeek()` refetches on mount and at midnight school time (a timeout computed with `domain` helpers); the build-time value is only the initial data.

## Services
`documents`, `lunch`, `uniforms`.

## As built
- The lunch week is loaded with the rest of the page; `useAtSchoolMidnight` re-reads the page data when a new school day starts.
- The shared note component is `~components/EmptyNote` (added in ticket 05).
- Payment methods, the supplier note, the lunch price text and the section intros are fixed copy in `src/constants/copy/resources.ts`.
- Lunch item photos are not shown; the design reference lists the menu as text.
- Prices use a constant dollar sign (`DEFAULT_CURRENCY_SYMBOL`), still to be confirmed.
