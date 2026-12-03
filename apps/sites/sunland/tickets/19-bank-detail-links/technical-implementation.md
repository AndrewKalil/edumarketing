# Technical implementation

## `services/school/school.types.ts`
`School`: add `bankName: string | null;` and `bankAccountNumber: string | null;`. `getSchool` selects `*`, so no query change.

## Not changed
`useDetailText` and the list components. The bank details are shown only where a row links to them.

## Checks
`pnpm -r typecheck`; `npx eslint --fix` on touched files; `pnpm --filter sunland build`, then search the HTML in `dist/` for `{bank}` and `{account number}`: no matches in visible HTML.
