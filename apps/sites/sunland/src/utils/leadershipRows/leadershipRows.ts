import { buildDivisionTree } from "@edumarketing/domain";

import type { PublicDivision } from "~services";

import { toLeadershipRow } from "./leadershipRows.utils";
import type { LeadershipRow, LeadershipVisit } from "./leadershipRows.types";

// One row per visible division with a visible leader, grouped by level: the principal, then the senior mistresses,
// then the lead teachers. Within a level, rows keep the order of the divisions chart. A subdivision led by the same
// person as its parent's row is folded into that row. Depth counts from the first shown ancestor.
export const getLeadershipRows = (divisions: PublicDivision[]): LeadershipRow[] => {
  const rows: LeadershipRow[] = [];
  const visit = (params: LeadershipVisit) => {
    const { node, parentRow, baseDepth } = params;
    const { division, depth, children } = node;
    const { leaderPersonId } = division;
    if (!leaderPersonId) {
      children.forEach((child) => visit({ node: child, parentRow: null, baseDepth }));
      return;
    }
    if (parentRow && parentRow.leader.id === leaderPersonId) {
      parentRow.alsoLeads.push(division.name);
      children.forEach((child) => visit({ node: child, parentRow, baseDepth }));
      return;
    }
    const base = baseDepth ?? depth;
    const row = toLeadershipRow({
      division,
      leaderPersonId,
      depth: depth - base,
      parentDivisionId: parentRow?.divisionId ?? null,
    });
    rows.push(row);
    children.forEach((child) => visit({ node: child, parentRow: row, baseDepth: base }));
  };
  buildDivisionTree(divisions).forEach((node) => visit({ node, parentRow: null, baseDepth: null }));
  return [...rows].sort((first, second) => first.depth - second.depth);
};
