# Ticket 01 — Technical implementation

## `camelize.types.ts`
```ts
type CamelCase<S extends string> = S extends `${infer Head}_${infer Tail}`
  ? `${Head}${Capitalize<CamelCase<Tail>>}`
  : S;

export type Camelize<T> = T extends readonly (infer Item)[]
  ? Camelize<Item>[]
  : T extends Date | null
    ? T
    : T extends object
      ? { [Key in keyof T as Key extends string ? CamelCase<Key> : Key]: Camelize<T[Key]> }
      : T;
```
(Jsonb columns typed `Json` stay as-is: `Camelize` must not rewrite their keys. Add a `JsonValue` guard so `Json` is returned unchanged.)

## Enums (`enums.ts`)
```ts
export enum SectionKey {
  Announcements = "announcements", Events = "events", Terms = "terms", Lunch = "lunch",
  Documents = "documents", People = "people", Athletics = "athletics", Uniforms = "uniforms",
  Admissions = "admissions", Academics = "academics", About = "about", Pages = "pages",
}
export enum MemberRole { SchoolAdmin = "school_admin", Editor = "editor", SectionEditor = "section_editor" }
// EventCategory, DocumentType, LunchItemKind, PersonCategory, PersonRole, PersonDivision, PersonGender, PageKey, ActivityAction,
// DraftStatus, ChangeOp, ChangeState
```
## Exhaustiveness check (`enums.test-d.ts` or a type test inside `enums.test.ts`)
```ts
import type { Database } from "@edumarketing/backend/types";

type DbEnums = Database["public"]["Enums"];
type AssertEqual<A, B> = [A] extends [B] ? ([B] extends [A] ? true : never) : never;

const sectionKeysMatch: AssertEqual<`${SectionKey}`, DbEnums["section_key"]> = true;
```
If a migration adds `section_key = 'gallery'`, `pnpm typecheck` fails until the TS enum gains `Gallery`. Do the same for every enum.

## Row types (`rows.ts`)
```ts
type Tables = Database["public"]["Tables"];
export type Event = Camelize<Tables["events"]["Row"]>;
export type Announcement = Camelize<Tables["announcements"]["Row"]>;
// ... one per table; insert/update variants are not exported: the admin writes through record_change, not insert
```
## Public views (`public.ts`)
```ts
type Views = Database["public_api"]["Views"];
export type PublicEvent = Camelize<NonNullable<Views["events"]["Row"]>>;
```
Views generate nullable columns; apply `NonNullable`-per-field helpers (`RequireFields<PublicEvent, "id" | "title" | "startsAt">`) for columns the view guarantees. List the guarantees in one constant per view so they are reviewable.

## Draft types (`draft.ts`)
`DraftChange` with `oldValue`, `baseValue`, `newValue` typed as `Json`; `Draft` with `status: DraftStatus`.

## Tests
- Type-level: every DB enum equals its TS enum (both directions)
- Runtime: `Object.values(SectionKey)` has 12 entries; no duplicate values
- `Camelize` of `{ school_id: string; created_at: string }` gives `{ schoolId: string; createdAt: string }` (type assertion)
- A `Json` column stays untouched (type assertion)
