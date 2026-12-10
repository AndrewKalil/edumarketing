import { buildDivisionTree } from "@edumarketing/domain";

import { LEADERSHIP_COPY } from "~constants/copy/about";
import type { PublicDivision } from "~services";

import type { LeadershipRow, LeadershipRowSource, LeadershipVisit } from "./LeadershipSection.types";

export const getLeadershipLede = (schoolYearLabel: string | null): string =>
  schoolYearLabel
    ? `${LEADERSHIP_COPY.lede} ${LEADERSHIP_COPY.ledeYear} ${schoolYearLabel}.`
    : `${LEADERSHIP_COPY.lede}.`;

// "With A", "With A and B", "With A, B and C".
export const getAlsoLeadsText = (names: string[]): string => {
  const last = names.at(-1) ?? "";
  const list = names.length > 1 ? `${names.slice(0, -1).join(", ")} ${LEADERSHIP_COPY.and} ${last}` : last;
  return `${LEADERSHIP_COPY.withPrefix} ${list}`;
};

const toRow = ({ division, leaderPersonId, depth }: LeadershipRowSource): LeadershipRow => ({
  divisionId: division.id,
  divisionName: division.name,
  depth,
  alsoLeads: [],
  leader: {
    id: leaderPersonId,
    honorific: division.leaderHonorific,
    fullName: division.leaderFullName ?? "",
    title: division.leaderTitle,
    imagePath: division.imagePath,
    imageAlt: division.imageAlt,
    imagePosition: division.imagePosition,
  },
});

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
    const row = toRow({ division, leaderPersonId, depth: depth - base });
    rows.push(row);
    children.forEach((child) => visit({ node: child, parentRow: row, baseDepth: base }));
  };
  buildDivisionTree(divisions).forEach((node) => visit({ node, parentRow: null, baseDepth: null }));
  return [...rows].sort((first, second) => first.depth - second.depth);
};
