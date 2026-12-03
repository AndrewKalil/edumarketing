# Technical implementation

## `src/school/school.types.ts`
```typescript
export interface SchoolDetails {
  phone: string | null;
  email: string | null;
  officeHours: string | null;
  address: string | null;
}

export interface SchoolProfile extends SchoolDetails {
  schoolId: string;
  admissionsYearLabel: string | null;
}
```

## New module `src/schoolDetails/`
Add to the root barrel.

`schoolDetails.constants.ts`
```typescript
export enum SchoolDetailKey {
  Phone = "phone",
  Email = "email",
  OfficeHours = "officeHours",
  Address = "address",
}
```
`SCHOOL_DETAILS: Record<SchoolDetailKey, SchoolDetailDefinition>`, one entry per key:

| Key | token | label | placeholder aliases (inside `[ ]`, any case) | keywords (whole words) |
|---|---|---|---|---|
| Phone | `{phone}` | School phone | `phone`, `phone number`, or a number shaped `ddd-ddd-dddd` where a digit may be `X` | phone, telephone, call |
| Email | `{email}` | School email | `email`, `office@email` | email, e-mail |
| OfficeHours | `{office hours}` | Office hours | `hours`, `office hours` | hours |
| Address | `{address}` | School address | `address`, `street address`, `school address` | address |

Aliases are a closed list on purpose: `[number]`, `[$]`, `[Date]`, `[store name and address]` and a bracketed time must not match.

`schoolDetails.ts`
```typescript
// Every known reference replaced by the school's value. An unset value becomes "[phone]", "[office hours]", ...
// Line breaks in a value become ", ". Unknown text in braces is left alone.
export const resolveSchoolDetails = (options: { text: string; details: SchoolDetails; isMarkdown?: boolean }): string;

export const getLinkedDetails = (text: string | null | undefined): SchoolDetailKey[];

// How many of the texts link to the detail.
export const countDetailLinks = (texts: (string | null | undefined)[], key: SchoolDetailKey): number;

export const getDetailSuggestion = (options: DetailSuggestionOptions): DetailSuggestion | null;
```
With `isMarkdown`, escape `\ * _ ` ~` in the inserted value.

`schoolDetails.types.ts`
```typescript
export interface DetailSuggestionOptions {
  value: string | null;
  // The other texts of the same row, e.g. its title.
  rowTexts: (string | null)[];
  // True for body-like fields, which may be offered a link while empty.
  canFillEmpty: boolean;
  details: SchoolDetails;
}

export interface DetailSuggestion {
  key: SchoolDetailKey;
  reason: DetailSuggestionReason;
  // The field's text after accepting.
  nextValue: string;
}
```
`enum DetailSuggestionReason { Placeholder = "placeholder", SameValue = "sameValue", EmptyField = "emptyField" }`

Rules, first match wins. A key is only offered when the school has a value for it and the field does not already link to it.
1. `Placeholder`: the text holds a bracketed alias. Replace that bracket with the token.
2. `SameValue`: the text contains the current value exactly. Replace it with the token.
3. `EmptyField`: the text is blank, `canFillEmpty`, and a row text contains a keyword. `nextValue` is the token alone.

Never invent surrounding words.

## `draft.constants.ts`
Field labels already include `officeHours`; add any of `phone`, `email`, `address` that do not read well from `humanizeField`.

## Checks
`pnpm -r typecheck`; `npx eslint --fix` on touched files.
