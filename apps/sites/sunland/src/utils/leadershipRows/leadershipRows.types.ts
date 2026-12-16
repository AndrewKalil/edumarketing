import type { DivisionNode } from "@edumarketing/domain";

import type { PublicDivision } from "~services";
import type { ImageFields } from "~types";

// A division leader as the site shows them. The photo is the division's override when set.
export interface LeadershipPerson extends ImageFields {
  id: string;
  honorific: string | null;
  fullName: string;
  // The division's leader title, e.g. "Senior master".
  title: string | null;
}

export interface LeadershipRow {
  divisionId: string;
  divisionName: string;
  // 0 for the top rows shown, 1 and deeper are indented.
  depth: number;
  // The row of the nearest ancestor with a leader; null for a top row.
  parentDivisionId: string | null;
  // Subdivisions led by the same person, folded into this row.
  alsoLeads: string[];
  leader: LeadershipPerson;
}

export interface LeadershipRowSource {
  division: PublicDivision;
  parentDivisionId: string | null;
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
