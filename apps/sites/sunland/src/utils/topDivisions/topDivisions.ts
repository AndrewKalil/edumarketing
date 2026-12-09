import { buildDivisionTree, getDivisionDescendantIds, getUniqueSlug } from "@edumarketing/domain";
import type { DivisionNode, DivisionTreeSource } from "@edumarketing/domain";

import { FALLBACK_DIVISION_ANCHOR, RESERVED_ANCHORS } from "./topDivisions.constants";
import type { AnchorDivisionSource, VisibleGradeSource, VisibleGradesParams } from "./topDivisions.types";

// The divisions the Academics page shows as sections: the children of the root when there is one
// root ("Whole school"), otherwise every root.
export const getTopDivisions = <TDivision extends DivisionTreeSource>(
  divisions: TDivision[],
): DivisionNode<TDivision>[] => {
  const roots = buildDivisionTree(divisions);
  const [onlyRoot] = roots;
  return roots.length === 1 && onlyRoot.children.length > 0 ? onlyRoot.children : roots;
};

// Section ids by division id, made from the names ("High school" -> "high-school"). The menu and
// the page both call this, so their addresses always match.
export const getDivisionAnchors = (nodes: DivisionNode<AnchorDivisionSource>[]): Record<string, string> => {
  const taken = new Set(RESERVED_ANCHORS);
  return Object.fromEntries(
    nodes.map((node) => {
      const { division } = node;
      const anchor = getUniqueSlug(division.name, taken) || getUniqueSlug(FALLBACK_DIVISION_ANCHOR, taken);
      taken.add(anchor);
      return [division.id, anchor];
    }),
  );
};

// Grades whose division is out of the tree (a hidden division above it) are dropped with it,
// and the rest come in school order.
export const getVisibleGrades = <TGrade extends VisibleGradeSource>(params: VisibleGradesParams<TGrade>): TGrade[] => {
  const { divisions, grades } = params;
  const visibleIds = new Set(
    buildDivisionTree(divisions).flatMap(({ division }) => [...getDivisionDescendantIds(divisions, division.id)]),
  );
  return grades.filter((grade) => visibleIds.has(grade.divisionId)).sort((first, second) => first.sortOrder - second.sortOrder);
};
