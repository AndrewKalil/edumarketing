import { buildDivisionTree } from "@edumarketing/domain";
import type { Division, DivisionNode } from "@edumarketing/domain";

import { ListRowStatusKind } from "~components";
import type { Grade } from "~services";

import { DESCRIPTION_LINE_BREAK } from "./GradesSection.constants";
import type { CourseGradeSource, GetGradeGroupsParams, GradeGroupView } from "./GradesSection.types";

const walkTree = (nodes: DivisionNode<Division>[]): Division[] =>
  nodes.flatMap((node) => [node.division, ...walkTree(node.children)]);

// How many courses are taught in each grade.
export const getCourseCounts = (rows: CourseGradeSource[]): Map<string, number> =>
  rows.reduce((counts, row) => {
    if (row.gradeId) counts.set(row.gradeId, (counts.get(row.gradeId) ?? 0) + 1);
    return counts;
  }, new Map<string, number>());

// One group per division in chart order: every division with nothing under it, plus any division that has grades.
export const getGradeGroups = (params: GetGradeGroupsParams): GradeGroupView[] => {
  const { divisions, grades, courseCounts, leaders } = params;
  const leaderById = new Map(leaders.map((leader) => [leader.id, leader]));

  return walkTree(buildDivisionTree(divisions))
    .filter(
      (division) =>
        !divisions.some((other) => other.parentId === division.id) ||
        grades.some((grade) => grade.divisionId === division.id),
    )
    .map((division) => ({
      division,
      leaderName: division.leaderPersonId === null ? null : (leaderById.get(division.leaderPersonId)?.name ?? null),
      entries: grades
        .filter((grade) => grade.divisionId === division.id)
        .map((grade) => ({ id: grade.id, grade, courseCount: courseCounts.get(grade.id) ?? 0 })),
    }));
};

// After the last grade of the division.
export const getNextGradeSortOrder = (grades: Grade[], divisionId: string): number =>
  grades
    .filter((grade) => grade.divisionId === divisionId)
    .reduce((next, grade) => Math.max(next, grade.sortOrder + 1), 0);

// Only exceptions are flagged. Hidden wins over a missing description.
export const getGradeStatus = (grade: Grade): ListRowStatusKind | null => {
  if (!grade.showOnSite) return ListRowStatusKind.Hidden;
  if ((grade.description ?? "").trim() === "") return ListRowStatusKind.Attention;
  return null;
};

export const getFirstLine = (text: string | null): string => (text ?? "").trim().split(DESCRIPTION_LINE_BREAK)[0] ?? "";
