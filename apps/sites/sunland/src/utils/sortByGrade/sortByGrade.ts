import { getGradeRank } from "./sortByGrade.utils";

// Pre-K first, then Grade 1 to 12, then anything else by name.
export const sortByGrade = <TItem extends { grade: string | null; name: string }>(items: TItem[]): TItem[] =>
  [...items].sort(
    (first, second) => getGradeRank(first.grade) - getGradeRank(second.grade) || first.name.localeCompare(second.name),
  );
