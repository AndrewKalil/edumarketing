# Technical implementation

## `packages/domain/src/school/school.types.ts`
Add to `SchoolDetails`: `bankCode`, `bankBranch`, `bankBranchCode`, `bankAccountName`, `businessOfficeHours`, `businessOfficeEmail` (all `string | null`).

## `packages/domain/src/schoolDetails/schoolDetails.constants.ts`
Add keys and definitions. Closed placeholder lists on purpose.

| Key (value) | Token | Label | placeholderPattern | keywordPattern |
|---|---|---|---|---|
| `BankCode` (`bankCode`) | `{bank code}` | Bank code | `/\[bank code\]/i` | `/\bbank code\b/i` |
| `BankBranch` (`bankBranch`) | `{branch}` | Bank branch | `/\[(?:branch\|bank branch)\]/i` | `/\bbranch\b/i` |
| `BankBranchCode` (`bankBranchCode`) | `{branch code}` | Branch code | `/\[branch code\]/i` | `/\bbranch code\b/i` |
| `BankAccountName` (`bankAccountName`) | `{account name}` | Account name | `/\[account name\]/i` | `/\baccount name\b/i` |
| `BusinessOfficeHours` (`businessOfficeHours`) | `{business hours}` | Business office hours | `/\[(?:business hours\|business office hours)\]/i` | `/\b(?:business hours\|payment hours)\b/i` |
| `BusinessOfficeEmail` (`businessOfficeEmail`) | `{business email}` | Business office email | `/\[(?:business email\|business office email)\]/i` | `/\b(?:business email\|receipts?)\b/i` |

`isSameValueIgnored: true` (new optional field on `SchoolDetailDefinition`, honoured by `replaceSameValue` in `schoolDetails.utils.ts`) is set on bank code, branch and branch code: their values (`001`, `Freeport`, `03159`) are short codes or common words, so finding one in a row must not suggest a link. Their bracket placeholders and keywords still suggest.

`DETAIL_TOKEN_PATTERN` is built from the definitions, so it needs no change. Check that `{bank code}` is not caught by the `{bank}` token: tokens are matched with their braces.

Check `packages/domain/src/draft/draft.constants.ts` `FIELD_LABELS`: the humanised column name is fine for the new fields, so no entries are needed.
