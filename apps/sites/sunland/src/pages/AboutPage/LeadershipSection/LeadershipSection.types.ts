import type { DivisionNode } from "@edumarketing/domain";

import type { PublicDivision } from "~services";

import type { LeadershipPerson } from "../StaffCard";

export interface LeadershipRow {
  divisionId: string;
  divisionName: string;
  // 0 for the top rows shown, 1 and deeper are indented.
  depth: number;
  // Subdivisions led by the same person, folded into this row.
  alsoLeads: string[];
  leader: LeadershipPerson;
}

export interface LeadershipSectionProps {
  rows: LeadershipRow[];
}

export interface LeadershipRowSource {
  division: PublicDivision;
  leaderPersonId: string;
  depth: number;
}

export interface LeadershipVisit {
  node: DivisionNode<PublicDivision>;
  // The row of the nearest ancestor with a leader, while the chain of leaders is unbroken.
  parentRow: LeadershipRow | null;
  // Tree depth of the first shown ancestor; null until a row is shown.
  baseDepth: number | null;
}
