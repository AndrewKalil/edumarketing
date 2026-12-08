import { buildDivisionTree } from "@edumarketing/domain";
import type { Division, DivisionNode } from "@edumarketing/domain";

import { DIVISION_INDENT } from "./useDivisions.constants";
import type { DivisionOption, NormalizeDivisionInput } from "./useDivisions.types";

// A division made in my draft only carries the fields I set; the rest default as the database would.
export const normalizeDivision = (row: NormalizeDivisionInput): Division => ({
  id: row.id,
  schoolId: row.schoolId ?? "",
  parentId: row.parentId ?? null,
  name: row.name ?? "",
  leaderTitle: row.leaderTitle ?? null,
  leaderPersonId: row.leaderPersonId ?? null,
  imageMediaId: row.imageMediaId ?? null,
  description: row.description ?? null,
  showOnSite: row.showOnSite ?? true,
  sortOrder: row.sortOrder ?? 0,
  archivedAt: row.archivedAt ?? null,
  publishedAt: row.publishedAt ?? null,
});

const flattenTree = (nodes: DivisionNode<Division>[]): DivisionOption[] =>
  nodes.flatMap((node) => [
    { value: node.division.id, label: `${DIVISION_INDENT.repeat(node.depth)}${node.division.name}` },
    ...flattenTree(node.children),
  ]);

// The division tree in school order, children indented under their parent.
export const getDivisionOptions = (divisions: Division[]): DivisionOption[] => flattenTree(buildDivisionTree(divisions));
