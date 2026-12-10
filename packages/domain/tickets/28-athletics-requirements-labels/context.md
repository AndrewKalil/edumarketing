# 28 — Athletics requirements in the domain package

## Parent
`tickets/68-athletics-requirements-setting`

## End state
- `SchoolProfile` gains `showAthleticsRequirements: boolean` and `athleticsRequirementsMd: string | null`.
- `packages/domain/src/draft/draft.constants.ts` field labels: `showAthleticsRequirements: "show athletics requirements"`, `athleticsRequirementsMd: "athletics requirements"`, so the Review screen reads naturally.
- Package typecheck passes.

## Builds on
`packages/domain/src/school/school.types.ts`, `draft.constants.ts`
