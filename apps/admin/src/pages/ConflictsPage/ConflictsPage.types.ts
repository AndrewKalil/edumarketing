import type { DraftChange } from "@edumarketing/domain";

import type { ConflictChoice, LiveRows } from "~services";

// One clashing field of one row. Every clashing change of the same field and row is settled together.
export interface ConflictItem {
  key: string;
  changeId: string;
  rowLabel: string;
  fieldLabel: string;
  publishedValue: string;
  draftValue: string;
  // The live row was removed while the draft was open: only "use published" is possible.
  isRowGone: boolean;
}

export interface ToConflictItemsOptions {
  changes: DraftChange[];
  liveRows: LiveRows;
  // Live names of rows, keyed `${tableName}:${rowId}`.
  rowNames: Record<string, string>;
}

export type ConflictChoices = Record<string, ConflictChoice>;

// The part of the radio change event the page reads: the field key and the chosen value.
export interface ConflictChoiceEvent {
  target: { name: string; value: ConflictChoice | undefined };
}
