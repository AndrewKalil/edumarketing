# 32 — Portal links in the domain package

## Parent
`tickets/79-portal-links`

## End state
- `SchoolProfile` gains `parentPortalUrl: string | null` and `teacherPortalUrl: string | null`.
- `packages/domain/src/draft/draft.constants.ts` labels: `parentPortalUrl: "parent portal address"`, `teacherPortalUrl: "teacher portal address"`.
- Package typecheck passes.

## Builds on
`packages/domain/src/school/school.types.ts`, `draft.constants.ts`; domain 28.
