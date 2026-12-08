import { groupBy, sortBy } from "ramda";

import {
  BOOK_LIST_LINE_BREAK,
  GRADE_LIST_LAST_JOINER,
  GRADE_LIST_SEPARATOR,
  GRADE_RANGE_JOINER,
  GRADE_RANGE_MIN_RUN,
  GRADE_TITLE_PATTERN,
  PLURAL_SUFFIX,
} from "./academics.constants";
import type {
  BuildCourseGridParams,
  CourseGridAxisSource,
  CourseGrid,
  CourseGridCell,
  DivisionNode,
  DivisionTreeSource,
  GradeLabelSource,
  GradeTitleParts,
  HasSharedMaterialsParams,
} from "./academics.types";

const OPENING_CHARACTERS = new Set(["[", "("]);
const CLOSING_CHARACTERS = new Set(["]", ")"]);
const SEPARATOR = ",";

// Splits at commas that are not inside [] or (). Display only: the stored text is never rewritten.
export const splitCourseItems = (text: string | null | undefined): string[] => {
  const items: string[] = [];
  let current = "";
  let depth = 0;
  for (const character of text ?? "") {
    if (OPENING_CHARACTERS.has(character)) depth += 1;
    if (CLOSING_CHARACTERS.has(character)) depth = Math.max(0, depth - 1);
    if (character === SEPARATOR && depth === 0) {
      items.push(current);
      current = "";
    } else {
      current += character;
    }
  }
  items.push(current);
  return items.map((item) => item.trim()).filter((item) => item !== "");
};

const bySortOrder = <T extends { sortOrder: number }>(a: T, b: T): number =>
  a.sortOrder - b.sortOrder;

export const buildCourseGrid = <TLevel extends CourseGridAxisSource, TSubject extends CourseGridAxisSource>(
  params: BuildCourseGridParams<TLevel, TSubject>,
): CourseGrid<TLevel, TSubject> => {
  const { levels, subjects, cells } = params;
  const liveLevels = levels.filter((level) => !level.archivedAt).sort(bySortOrder);
  const cellsBySubjectAndLevel = new Map(
    cells.map((cell) => [`${cell.subjectId}:${cell.levelId}`, cell]),
  );
  const rows = subjects
    .filter((subject) => !subject.archivedAt)
    .sort(bySortOrder)
    .map((subject) => ({
      subject,
      cells: Object.fromEntries(
        liveLevels.map((level): [string, CourseGridCell] => {
          const cell = cellsBySubjectAndLevel.get(`${subject.id}:${level.id}`);
          return [level.id, cell ? { cellId: cell.id, text: cell.text } : { text: "" }];
        }),
      ),
    }));
  return { levels: liveLevels, rows };
};

const ROOT_KEY = "";

const groupByParent = <TDivision extends DivisionTreeSource>(
  divisions: TDivision[],
): Partial<Record<string, TDivision[]>> =>
  groupBy(
    (division: TDivision) => division.parentId ?? ROOT_KEY,
    sortBy((division: TDivision) => division.sortOrder, divisions),
  );

// Roots first, children under their parent, each level in sort order. A row whose parent is not
// in the list (hidden on the website) is dropped with its whole subtree, so hiding a division hides
// everything under it.
export const buildDivisionTree = <TDivision extends DivisionTreeSource>(
  divisions: TDivision[],
): DivisionNode<TDivision>[] => {
  const childrenByParent = groupByParent(divisions);
  const visited = new Set<string>();
  const buildLevel = (parentKey: string, depth: number): DivisionNode<TDivision>[] =>
    (childrenByParent[parentKey] ?? [])
      .filter((division) => !visited.has(division.id))
      .map((division) => {
        visited.add(division.id);
        return { division, depth, children: buildLevel(division.id, depth + 1) };
      });
  return buildLevel(ROOT_KEY, 0);
};

// The ids of a division and everything under it. The admin uses it to keep a division
// out of its own "Sits under" list.
export const getDivisionDescendantIds = (divisions: DivisionTreeSource[], id: string): Set<string> => {
  const childrenByParent = groupByParent(divisions);
  const ids = new Set<string>([id]);
  const queue = [id];
  while (queue.length > 0) {
    const current = queue.shift() ?? ROOT_KEY;
    for (const child of childrenByParent[current] ?? []) {
      if (!ids.has(child.id)) {
        ids.add(child.id);
        queue.push(child.id);
      }
    }
  }
  return ids;
};

// Root to the division. Stops at a missing parent, so a broken chain returns the part that exists.
export const getDivisionPath = <TDivision extends DivisionTreeSource>(
  divisions: TDivision[],
  id: string,
): TDivision[] => {
  const byId = new Map(divisions.map((division) => [division.id, division]));
  const path: TDivision[] = [];
  const seen = new Set<string>();
  let current = byId.get(id);
  while (current && !seen.has(current.id)) {
    seen.add(current.id);
    path.unshift(current);
    current = current.parentId ? byId.get(current.parentId) : undefined;
  }
  return path;
};

const parseGradeTitle = (title: string): GradeTitleParts | null => {
  const match = GRADE_TITLE_PATTERN.exec(title.trim());
  return match ? { word: match[1], number: match[2] } : null;
};

const joinList = (items: string[]): string =>
  items.length < 2
    ? items.join("")
    : `${items.slice(0, -1).join(GRADE_LIST_SEPARATOR)}${GRADE_LIST_LAST_JOINER}${items[items.length - 1]}`;

// Grades in school order. One grade: its title. Three or more consecutive grades: a range
// ("Grades 7 to 12", "Pre-K to Grade 6"). Otherwise a list ("Grades 7, 9 and 11"). When every
// title is "<word> <number>" with the same word, the word is written once, made plural.
export const getGradeRangeLabel = (
  selected: GradeLabelSource[],
  allGrades: GradeLabelSource[],
): string => {
  const positions = new Map(
    sortBy((grade: GradeLabelSource) => grade.sortOrder, allGrades).map((grade, index) => [grade.id, index]),
  );
  const ordered = sortBy(
    (grade: GradeLabelSource) => positions.get(grade.id) ?? grade.sortOrder,
    selected,
  );
  if (ordered.length <= 1) return ordered.map((grade) => grade.title).join("");
  const first = ordered[0];
  const last = ordered[ordered.length - 1];
  const isRun = ordered.every(
    (grade, index) =>
      positions.has(grade.id) && positions.get(grade.id) === (positions.get(first.id) ?? 0) + index,
  );
  const shown = isRun && ordered.length >= GRADE_RANGE_MIN_RUN ? [first, last] : ordered;
  const parts = shown.map((grade) => parseGradeTitle(grade.title));
  const sharedWord = parts.every((part) => part && part.word === parts[0]?.word) ? parts[0]?.word : undefined;
  const items = sharedWord ? parts.map((part) => part?.number ?? "") : shown.map((grade) => grade.title);
  const prefix = sharedWord ? `${sharedWord}${PLURAL_SUFFIX} ` : "";
  return shown.length === ordered.length
    ? `${prefix}${joinList(items)}`
    : `${prefix}${items.join(GRADE_RANGE_JOINER)}`;
};

// One book per line; trims each line and drops empty ones. Display only.
export const splitBookList = (text: string | null | undefined): string[] =>
  (text ?? "")
    .split(BOOK_LIST_LINE_BREAK)
    .map((line) => line.trim())
    .filter((line) => line !== "");

// True when every row has the same book list (line by line, trimmed) and the same curriculum key.
export const hasSharedMaterials = <TRow>(params: HasSharedMaterialsParams<TRow>): boolean => {
  const { rows, getBookList, getCurriculumKey } = params;
  const keys = new Set(
    rows.map((row) => JSON.stringify([splitBookList(getBookList(row)), getCurriculumKey(row) ?? null])),
  );
  return keys.size <= 1;
};
