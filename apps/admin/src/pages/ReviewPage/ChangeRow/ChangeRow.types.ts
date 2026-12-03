import type { DraftChange, SchoolDetailKey } from "@edumarketing/domain";

import type { DetailUsage } from "~hooks";

import type { PendingUnselect } from "../ReviewPage.types";

// What every row of the list shares; passed down once instead of per row.
export interface ChangeRowShared {
  pendingChanges: DraftChange[];
  authorLabel: string;
  selectedIds: string[];
  canEditDraft: boolean;
  isBusy: boolean;
  pendingUnselect: PendingUnselect | null;
  errorMessagesByChange: Record<string, string[]>;
  // Live names of rows, keyed `${tableName}:${rowId}`.
  rowNames: Record<string, string>;
  // The list items linking to each school detail, with this draft applied.
  detailUsage: Record<SchoolDetailKey, DetailUsage[]>;
  onToggleSelection: (changeId: string) => void;
  onToggleGroup: (changeIds: string[]) => void;
  onConfirmUnselect: () => void;
  onCancelUnselect: () => void;
  onUndo: (changeId: string) => void;
  // Several changes that only make sense together.
  onUndoMany: (changeIds: string[]) => void;
  onRestore: (change: DraftChange) => void;
}

export interface ChangeRowProps {
  change: DraftChange;
  shared: ChangeRowShared;
  // Undone rows are muted, have no checkbox and no actions.
  isUndone?: boolean;
}
