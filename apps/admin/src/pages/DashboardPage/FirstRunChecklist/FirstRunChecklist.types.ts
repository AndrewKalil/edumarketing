import type { ChecklistKey } from "./FirstRunChecklist.constants";

// One flag per checklist rule. Draft data counts, so a tick appears as soon as the admin enters it.
export type ChecklistInputs = Record<ChecklistKey, boolean>;

export interface ChecklistItemState {
  key: ChecklistKey;
  label: string;
  isDone: boolean;
}

export interface ChecklistState {
  items: ChecklistItemState[];
  doneCount: number;
  totalCount: number;
}

export interface ChecklistHiddenKeyOptions {
  userId: string;
  schoolId: string;
}

export interface GetCurrentMondayOptions {
  now: Date;
  timeZone: string;
}
