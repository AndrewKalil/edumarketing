# QA — packages/domain/12-athletics-helpers

- [ ] `pnpm -r typecheck` passes with zero errors
- [ ] `pnpm -r lint` passes with zero warnings
- [ ] `Team`, `Honour`, `groupHonoursByYear`, `getTeamCoachName` and `hasPlaceholderText` import from `@edumarketing/domain`
- [ ] Honours for 2023, 2026 and 2020 group as 2026, 2023, 2020
- [ ] A `[Year]` honour sorts after every numeric year
- [ ] Honours inside one year keep their `sortOrder`
- [ ] A team with `coachPersonId` returns that person's display name
- [ ] A team with only `coachName` returns the typed name
- [ ] A team with neither returns `null`
- [ ] `hasPlaceholderText("[Year] Champions")` is true and `hasPlaceholderText("2023 Champions")` is false
