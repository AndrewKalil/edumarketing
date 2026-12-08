# Technical implementation

Everything lives in `packages/domain/src/academics/`, in the existing files by concern. Field names are camelCase versions of backend 52's columns.

## `academics.types.ts` (add)
```ts
export interface Division {
  id: string;
  schoolId: string;
  parentId: string | null;
  name: string;
  leaderTitle: string | null;
  leaderPersonId: string | null;
  imageMediaId: string | null;
  description: string | null;
  showOnSite: boolean;
  sortOrder: number;
  archivedAt: string | null;
  publishedAt: string | null;
}

export interface Grade {
  id: string;
  schoolId: string;
  divisionId: string;
  title: string;
  description: string | null;
  imageMediaId: string | null;
  showOnSite: boolean;
  sortOrder: number;
  archivedAt: string | null;
  publishedAt: string | null;
}

export interface CourseCategory {
  id: string;
  schoolId: string;
  name: string;
  sortOrder: number;
  archivedAt: string | null;
  publishedAt: string | null;
}

export interface Course {
  id: string;
  schoolId: string;
  categoryId: string;
  name: string;
  slug: string;
  description: string | null;
  imageMediaId: string | null;
  showOnSite: boolean;
  sortOrder: number;
  archivedAt: string | null;
  publishedAt: string | null;
}

export interface CourseGrade {
  id: string;
  schoolId: string;
  courseId: string;
  gradeId: string;
  bookList: string | null;
  curriculumDocumentId: string | null;
}

// What the tree builder needs; the public views have fewer columns.
export interface DivisionTreeSource {
  id: string;
  parentId: string | null;
  sortOrder: number;
}

export interface DivisionNode<TDivision extends DivisionTreeSource> {
  division: TDivision;
  depth: number;
  children: DivisionNode<TDivision>[];
}

export interface GradeLabelSource {
  id: string;
  title: string;
  sortOrder: number;
}

export interface SharedMaterialsSource {
  bookList: string | null;
  curriculumDocumentId: string | null;
}
```
The site's public rows use `curriculumPath` instead of `curriculumDocumentId`; `hasSharedMaterials` takes a key getter so both fit (see below).

## `academics.constants.ts` (add)
```ts
// Mirrors the depth limit in assert_division_tree (backend 52).
export const DIVISION_MAX_DEPTH = 20;
export const GRADE_RANGE_JOINER = " to ";
```

## `academics.utils.ts` (add)
```ts
// Roots first, children under their parent, each level in sort order. A row whose parent is not
// in the list (hidden on the website) is dropped with its whole subtree, so hiding a division hides
// everything under it.
export const buildDivisionTree = <TDivision extends DivisionTreeSource>(
  divisions: TDivision[],
): DivisionNode<TDivision>[];

// The ids of a division and everything under it. The admin uses it to keep a division
// out of its own "Sits under" list.
export const getDivisionDescendantIds = (divisions: DivisionTreeSource[], id: string): Set<string>;

// Root to the division, e.g. ["Whole school", "High school", "Senior high school"] when mapped to names.
export const getDivisionPath = <TDivision extends DivisionTreeSource>(divisions: TDivision[], id: string): TDivision[];

// Grades in sort order. One grade: its title. A run of three or more consecutive grades (by position in the
// school's full grade list): "<first> to <last>" with the shared word kept once when the titles
// share a prefix ("Grades 7 to 9"), otherwise "<first title> to <last title>". Gaps: titles joined
// with commas and "and".
export const getGradeRangeLabel = (selected: GradeLabelSource[], allGrades: GradeLabelSource[]): string;

// One book per line; trims each line and drops empty ones. Display only.
export const splitBookList = (text: string | null | undefined): string[];

// True when every row has the same book list (compared line by line via splitBookList) and the
// same curriculum key. Takes one params object (lint allows at most 2 parameters):
// HasSharedMaterialsParams<TRow> = { rows, getBookList, getCurriculumKey } in academics.types.ts.
export const hasSharedMaterials = <TRow>(params: HasSharedMaterialsParams<TRow>): boolean;
```
Plural prefix rule for `getGradeRangeLabel`: when both titles are "<Word> <number>" with the same word, write "<Word>s <a> to <b>". Do not hard-code "Grade"; derive the word from the titles. Kindergarten-style titles without a number fall back to "<first> to <last>". The shared word is also collapsed in lists ("Grades 7, 9 and 11"). Two consecutive grades read as a list ("Grades 7 and 8"), not a range. Joiners, the title pattern and the line break live in `academics.constants.ts`.

Use ramda where it reads better (`sortBy`, `groupBy`). Keep each function pure.

## Barrel
`academics/index.ts` already re-exports the three files; nothing to add.

## Checks
`pnpm --filter @edumarketing/domain typecheck` (or the package's script) with zero errors; `npx eslint --fix` on changed files.
