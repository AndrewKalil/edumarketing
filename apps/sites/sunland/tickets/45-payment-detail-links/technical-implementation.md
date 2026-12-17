# Technical implementation

`services/school/school.types.ts`: add to `School` the camelCase fields `bankCode`, `bankBranch`, `bankBranchCode`, `bankAccountName`, `businessOfficeHours`, `businessOfficeEmail` (`string | null`). The school query selects `*` from `public_api.schools`, so it returns them once backend 71 is applied; confirm in `school.ts` that the camelizing keeps them.

`useDetailText` passes the whole school to `resolveSchoolDetails`, so nothing else changes. Check `pnpm -r typecheck` and a pre-render of `/resources`.
