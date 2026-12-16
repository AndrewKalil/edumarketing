import {
  PersonCategory,
  getDivisionDescendantIds,
  getGradeRangeLabel,
  getPersonDisplayName,
} from "@edumarketing/domain";
import type { Division, DivisionNode, JsonValue } from "@edumarketing/domain";

import { DivisionField } from "~services";

import {
  DIVISION_INITIALS_LIMIT,
  DIVISIONS_COPY,
  DivisionInsertPosition,
  DivisionMoveDirection,
  InsertSide,
} from "./DivisionsSection.constants";
import type {
  DivisionInsertBesideParams,
  DivisionInsertParams,
  DivisionInsertPlanParams,
  DivisionLeader,
  DivisionListItem,
  DivisionMoveParams,
  DivisionPlan,
  DivisionPlanUpdate,
  DivisionReorderParams,
  DivisionTopLevelParams,
  DivisionView,
  GetDivisionViewsParams,
  LeaderSource,
} from "./DivisionsSection.types";

const bySortOrder = (first: { sortOrder: number }, second: { sortOrder: number }): number =>
  first.sortOrder - second.sortOrder;

const getSiblings = (divisions: Division[], parentId: string | null): Division[] =>
  divisions.filter((division) => division.parentId === parentId).sort(bySortOrder);

const getNextSortOrder = (rows: { sortOrder: number }[]): number =>
  rows.reduce((next, row) => Math.max(next, row.sortOrder + 1), 0);

const getNewDivisionValues = (parentId: string | null, sortOrder: number): Record<string, JsonValue> => ({
  parentId,
  name: DIVISIONS_COPY.newDivision,
  showOnSite: true,
  sortOrder,
});

export const getInitials = (name: string): string =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, DIVISION_INITIALS_LIMIT)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");

// Active staff, in People order, who can be picked as a leader.
export const getLeaderCandidates = (people: LeaderSource[]): DivisionLeader[] =>
  people
    .filter((person) => (person.archivedAt ?? null) === null && person.category !== PersonCategory.Student)
    .map((person) => ({ person, sortOrder: person.sortOrder ?? 0 }))
    .sort(bySortOrder)
    .map(({ person }) => ({
      id: person.id,
      name: getPersonDisplayName({ honorific: person.honorific ?? null, fullName: person.fullName ?? "" }),
      imageMediaId: person.imageMediaId ?? null,
    }));

export const getDivisionViews = (params: GetDivisionViewsParams): Map<string, DivisionView> => {
  const { divisions, grades, leaders } = params;
  const divisionById = new Map(divisions.map((division) => [division.id, division]));
  const leaderById = new Map(leaders.map((leader) => [leader.id, leader]));

  return new Map(
    divisions.map((division) => {
      const leader = division.leaderPersonId === null ? null : (leaderById.get(division.leaderPersonId) ?? null);
      const parent = division.parentId === null ? null : (divisionById.get(division.parentId) ?? null);
      const subtreeIds = getDivisionDescendantIds(divisions, division.id);
      const subtreeGrades = grades.filter((grade) => subtreeIds.has(grade.divisionId));
      const directGradeCount = grades.filter((grade) => grade.divisionId === division.id).length;
      const siblings = getSiblings(divisions, division.parentId);
      const siblingIndex = siblings.findIndex((sibling) => sibling.id === division.id);
      const hasChildren = divisions.some((other) => other.parentId === division.id);
      const view: DivisionView = {
        division,
        leader,
        photoMediaId: leader?.imageMediaId ?? null,
        isLedByParentLeader: leader !== null && parent?.leaderPersonId === leader.id,
        gradeRangeLabel: getGradeRangeLabel(subtreeGrades, grades),
        hasGradesInSubdivisions: subtreeGrades.length > directGradeCount,
        canRemove: !hasChildren && directGradeCount === 0,
        canMoveEarlier: siblingIndex > 0,
        canMoveLater: siblingIndex >= 0 && siblingIndex < siblings.length - 1,
        alsoLeads:
          leader === null
            ? []
            : divisions
                .filter((other) => other.id !== division.id && other.leaderPersonId === leader.id)
                .map((other) => other.name),
      };
      return [division.id, view];
    }),
  );
};

// The tree flattened depth-first for the phone list.
export const flattenDivisionTree = (
  nodes: DivisionNode<Division>[],
  views: Map<string, DivisionView>,
): DivisionListItem[] =>
  nodes.flatMap((node) => {
    const view = views.get(node.division.id);
    const rest = flattenDivisionTree(node.children, views);
    return view ? [{ view, depth: node.depth }, ...rest] : rest;
  });

// The new division takes the target's place; the target moves under it.
export const getInsertAbove = (params: DivisionInsertParams): DivisionPlan => {
  const { target, newId } = params;
  return {
    create: { id: newId, values: getNewDivisionValues(target.parentId, target.sortOrder) },
    updates: [{ id: target.id, field: DivisionField.ParentId, value: newId }],
  };
};

// A sibling before or after the target; later siblings are renumbered.
export const getInsertBeside = (params: DivisionInsertBesideParams): DivisionPlan => {
  const { divisions, target, newId, side } = params;
  const siblings = getSiblings(divisions, target.parentId);
  const targetIndex = siblings.findIndex((sibling) => sibling.id === target.id);
  const insertIndex = side === InsertSide.After ? targetIndex + 1 : targetIndex;
  const ordered = [...siblings.slice(0, insertIndex).map((row) => row.id), newId, ...siblings.slice(insertIndex).map((row) => row.id)];
  const updates: DivisionPlanUpdate[] = siblings
    .filter((sibling) => ordered.indexOf(sibling.id) !== sibling.sortOrder)
    .map((sibling) => ({ id: sibling.id, field: DivisionField.SortOrder, value: ordered.indexOf(sibling.id) }));
  return { create: { id: newId, values: getNewDivisionValues(target.parentId, insertIndex) }, updates };
};

// A subdivision at the end of the target's children.
export const getInsertBelow = (params: DivisionInsertParams): DivisionPlan => {
  const { divisions, target, newId } = params;
  const sortOrder = getNextSortOrder(getSiblings(divisions, target.id));
  return { create: { id: newId, values: getNewDivisionValues(target.id, sortOrder) }, updates: [] };
};

// A division at the top of the chart, after the others there.
export const getInsertTopLevel = (params: DivisionTopLevelParams): DivisionPlan => {
  const { divisions, newId } = params;
  const sortOrder = getNextSortOrder(getSiblings(divisions, null));
  return { create: { id: newId, values: getNewDivisionValues(null, sortOrder) }, updates: [] };
};

export const getInsertPlan = (params: DivisionInsertPlanParams): DivisionPlan => {
  const { position } = params;
  switch (position) {
    case DivisionInsertPosition.Above:
      return getInsertAbove(params);
    case DivisionInsertPosition.Before:
      return getInsertBeside({ ...params, side: InsertSide.Before });
    case DivisionInsertPosition.After:
      return getInsertBeside({ ...params, side: InsertSide.After });
    case DivisionInsertPosition.Below:
      return getInsertBelow(params);
    default: {
      const exhaustive: never = position;
      throw new Error(`Unhandled position: ${String(exhaustive)}`);
    }
  }
};

// Moving a division puts it last under its new parent; its subtree moves with it.
export const getMoveUpdates = (params: DivisionMoveParams): DivisionPlanUpdate[] => {
  const { divisions, division, parentId } = params;
  const siblings = getSiblings(divisions, parentId).filter((sibling) => sibling.id !== division.id);
  return [
    { id: division.id, field: DivisionField.ParentId, value: parentId },
    { id: division.id, field: DivisionField.SortOrder, value: getNextSortOrder(siblings) },
  ];
};

// Swaps a division with its neighbour. The siblings are renumbered 0, 1, 2... so the order is exact even when
// two share a number. The site and the About page show divisions in this order.
export const getReorderUpdates = (params: DivisionReorderParams): DivisionPlanUpdate[] => {
  const { divisions, division, direction } = params;
  const siblings = getSiblings(divisions, division.parentId);
  const index = siblings.findIndex((sibling) => sibling.id === division.id);
  const swapIndex = direction === DivisionMoveDirection.Earlier ? index - 1 : index + 1;
  if (index < 0 || swapIndex < 0 || swapIndex >= siblings.length) return [];
  const ordered = siblings.map((sibling) => sibling.id);
  [ordered[index], ordered[swapIndex]] = [ordered[swapIndex], ordered[index]];
  return siblings
    .filter((sibling) => ordered.indexOf(sibling.id) !== sibling.sortOrder)
    .map((sibling) => ({ id: sibling.id, field: DivisionField.SortOrder, value: ordered.indexOf(sibling.id) }));
};
