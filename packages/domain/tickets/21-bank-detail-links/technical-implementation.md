# Technical implementation

## `src/school/school.types.ts`
`SchoolDetails`: add `bankName: string | null;` and `bankAccountNumber: string | null;`.

## `src/schoolDetails/schoolDetails.constants.ts`
`SchoolDetailKey`: add `BankName = "bankName"`, `BankAccountNumber = "bankAccountNumber"`, after `Address`.

| Key | token | label | placeholderPattern | keywordPattern |
|---|---|---|---|---|
| BankName | `{bank}` | Bank name | `/\[(?:bank\|bank name)\]/i` | `/\bbank\b/i` |
| BankAccountNumber | `{account number}` | Bank account number | `/\[(?:account number\|bank account number)\]\|(?<=\baccount\s+)\[number\]/i` | `/\baccount\b/i` |

No change to the functions. `[Bank], account [number].` is offered the bank name first, then the account number.

## `src/draft/draft.constants.ts`
`humanizeField` already reads well ("bank name", "bank account number"); no entry needed.

## Checks
`npx eslint --fix` on touched files. `pnpm -r typecheck` passes after admin 75 and site 19.
