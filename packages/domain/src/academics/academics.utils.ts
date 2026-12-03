import type {
  BuildCourseGridParams,
  CourseGridAxisSource,
  CourseGrid,
  CourseGridCell,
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
