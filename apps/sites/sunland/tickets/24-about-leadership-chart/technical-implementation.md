# Technical implementation

## Data
- `src/pages/AboutPage/AboutPage.utils.ts`: load `getDivisions()` (from sunland 23's service) with the other About data; build `leadership: LeadershipRow[]` instead of `staff`.
- If `getStaffLeaders` in `src/utils` has no other users after this, delete it.

## `src/pages/AboutPage/LeadershipSection/LeadershipSection.utils.ts`
```ts
export interface LeadershipRow {
  divisionId: string;
  divisionName: string;
  depth: number;            // 0 for top rows shown, 1+ indented
  alsoLeads: string[];      // folded subdivision names
  leader: LeadershipPerson; // shape StaffCard accepts: honorific, fullName, gender, title, imagePath, imageAlt, imagePosition
}

// Depth-first over buildDivisionTree. Skip divisions with no leaderPersonId (none set, or hidden).
// Fold a child into its parent's row (alsoLeads) when both have the same leaderPersonId; skip the
// child's own row but still visit its children.
export const getLeadershipRows = (divisions: PublicDivision[]): LeadershipRow[];
```
Depth shown is the division's depth in the tree minus the depth of the first shown ancestor, so the root row is 0.


## `StaffCard`
Accept a `title` override: the role line shows `leader.title` (the division's leader title, e.g. "Senior master") instead of `getPersonTitle(person)`. Keep the old behaviour when no override is given.

## `LeadershipSection.tsx` / `.module.scss`
- Rows on `ui.rows` (1px primary top rule, line between rows); grid `minmax(0,5fr) minmax(0,7fr)`, gap 48; stacks under the narrow breakpoint.
- Left: division name 20px/600 primary; "With {names}" 15px muted, names joined with commas and "and".
- Indent depth ≥ 1: `padding-left: 20px` and a 3px `var(--color-accent)` left border.
- Copy in `src/constants/copy/about.ts` → `LEADERSHIP_COPY.withPrefix = "With"`.

## Checks
Typecheck, lint with zero warnings, build, check at 390px and 1280px.
