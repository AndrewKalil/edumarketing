# Technical implementation (paths under `apps/sites/sunland/src/`)

- `services/school/school.types.ts`: add `showAthleticsRequirements: boolean` and `athleticsRequirementsMd: string | null` to `School`.
- `constants/copy/athletics.ts`: remove `JOIN_COPY.body`.
- `pages/AthleticsPage/JoinSection/JoinSection.tsx`: add prop `requirementsMd: string`; render `<Markdown text={requirementsMd} />` in place of the paragraphs. Pass nothing else new.
- `pages/AthleticsPage/AthleticsPage.tsx`: `const { athleticsName, showAthleticsRequirements, athleticsRequirementsMd } = useSchool();` compute `requirementsMd = showAthleticsRequirements ? athleticsRequirementsMd?.trim() ?? "" : ""` before `return`; render `JoinSection` only when it is non-empty.
- `constants/navigation.ts`: the "Joining a team" child link is added only when the same condition holds. Pass a `hasJoinSection` flag into the menu builder (the function already takes params) from where `athleticsLabel` is computed.
- Check where pages are pre-rendered: the school data is loaded once per build, so a rebuild (ticket 14) is needed for a published change to appear. Note this in the staff guide if it is not already stated.

```
pnpm --filter sunland typecheck
npx eslint --fix <each changed file>
```
