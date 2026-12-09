# Technical implementation

## Data
- `src/pages/AboutPage/AboutPage.utils.ts`: load `getDivisions()` (from sunland 23's service) in place of `getPeople()` (About used people only for the staff list); build `leadership: LeadershipRow[]` instead of `staff`.
- `getStaffLeaders` and `LEADERSHIP_ROLES` in `src/utils/sortLeadership` have no other users after this: delete them. `getPrincipal` / `getStudentLeaders` stay (Home page).

## `src/pages/AboutPage/LeadershipSection/LeadershipSection.utils.ts`
```ts
export interface LeadershipRow {
  divisionId: string;
  divisionName: string;
  depth: number;            // 0 for top rows shown, 1+ indented
  alsoLeads: string[];      // folded subdivision names
  leader: LeadershipPerson; // shape StaffCard accepts: id, honorific, fullName, title, imagePath, imageAlt, imagePosition
}

// Depth-first over buildDivisionTree. Skip divisions with no leaderPersonId (none set, or hidden).
// Fold a child into its parent's row (alsoLeads) when both have the same leaderPersonId; skip the
// child's own row but still visit its children (which then compare against that same row).
export const getLeadershipRows = (divisions: PublicDivision[]): LeadershipRow[];
```
Depth shown is the division's depth in the tree minus the depth of the first shown ancestor, so the root row is 0.


## `StaffCard`
About is its only user, so it takes `person: LeadershipPerson` instead of `Person`. The role line shows `person.title` (the division's leader title, e.g. "Senior master") and is left out when the division has no leader title. `getPersonTitle` is no longer used here.
`LeadershipPerson` lives in `StaffCard.types.ts`; the row type lives in `LeadershipSection.types.ts` (file separation).

## `LeadershipSection.tsx` / `.module.scss`
- Rows on `ui.rows` (1px primary top rule, line between rows); grid `minmax(0,5fr) minmax(0,7fr)`, gap 48; stacks under the narrow breakpoint.
- Left: division name 20px/600 primary; "With {names}" 15px muted, names joined with commas and "and".
- Indent depth ≥ 1: `padding-left: 20px` and a 3px `var(--color-accent)` left border.
- Copy in `src/constants/copy/about.ts` → `LEADERSHIP_COPY.withPrefix = "With"`.

## Checks
Typecheck, lint with zero warnings, build, check at 390px and 1280px.
