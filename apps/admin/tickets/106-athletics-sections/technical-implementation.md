## Files
- `src/constants/routes.ts`: `AthleticsSection { Teams = "teams", Honours = "honours" }`
- `AppRoutes.tsx`: nested routes under `SchoolRoutePath.Athletics` inside `SectionLayout`; index redirect
- `pages/AthleticsPage/` split into `AthleticsLayout`, `TeamsSection`, `HonoursSection`; move `TeamsCard` content into the sheet style (no `CardSection`)
- Remove the two-column grid
