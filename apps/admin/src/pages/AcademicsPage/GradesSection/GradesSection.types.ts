import type { Division, Grade } from "~services";

import type { DivisionLeader } from "../DivisionsSection/DivisionsSection.types";

// One row of the list. The id is the grade's, so the sortable list can key on it.
export interface GradeEntry {
  id: string;
  grade: Grade;
  // Courses taught in this grade; Delete waits until it is zero.
  courseCount: number;
}

// A division and its grades, in the sheet's order.
export interface GradeGroupView {
  division: Division;
  leaderName: string | null;
  entries: GradeEntry[];
}

export interface GetGradeGroupsParams {
  divisions: Division[];
  grades: Grade[];
  courseCounts: Map<string, number>;
  leaders: DivisionLeader[];
}
