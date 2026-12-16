import type { Division, JsonValue } from "@edumarketing/domain";

import type { DivisionField, Person } from "~services";

import type { DivisionInsertPosition, DivisionMoveDirection, InsertSide } from "./DivisionsSection.constants";

// A person row from the overlay; one made in my draft only carries the fields I set.
export type LeaderSource = Pick<Person, "id"> & Partial<Person>;

// A staff member who can lead a division.
export interface DivisionLeader {
  id: string;
  name: string;
  imageMediaId: string | null;
}

// Everything the chart, the list and the dialog show about one division.
export interface DivisionView {
  division: Division;
  leader: DivisionLeader | null;
  // The leader's photo; the division's own photo is not shown on this chart.
  photoMediaId: string | null;
  // The same person leads the parent: the card says "Led by" instead of repeating the photo.
  isLedByParentLeader: boolean;
  // Grades in the division and everything under it.
  gradeRangeLabel: string;
  hasGradesInSubdivisions: boolean;
  // No live subdivisions and no live grades (the database refuses to archive otherwise).
  canRemove: boolean;
  // It has an earlier / later sibling to swap places with.
  canMoveEarlier: boolean;
  canMoveLater: boolean;
  // Names of the other divisions the leader leads.
  alsoLeads: string[];
}

export interface GetDivisionViewsParams {
  divisions: Division[];
  grades: { id: string; title: string; sortOrder: number; divisionId: string }[];
  leaders: DivisionLeader[];
}

export interface DivisionPlanUpdate {
  id: string;
  field: DivisionField;
  value: JsonValue;
}

// One new division and the changes it causes around it, recorded together.
export interface DivisionPlan {
  create: { id: string; values: Record<string, JsonValue> };
  updates: DivisionPlanUpdate[];
}

export interface DivisionTopLevelParams {
  divisions: Division[];
  newId: string;
}

export interface DivisionInsertParams extends DivisionTopLevelParams {
  target: Division;
}

export interface DivisionInsertBesideParams extends DivisionInsertParams {
  side: InsertSide;
}

export interface DivisionInsertPlanParams extends DivisionInsertParams {
  position: DivisionInsertPosition;
}

export interface DivisionMoveParams {
  divisions: Division[];
  division: Division;
  parentId: string | null;
}

export interface DivisionReorderParams {
  divisions: Division[];
  division: Division;
  direction: DivisionMoveDirection;
}

export interface DivisionListItem {
  view: DivisionView;
  depth: number;
}
