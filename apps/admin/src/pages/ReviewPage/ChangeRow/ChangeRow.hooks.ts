import { useCallback } from "react";
import { canUndoChange } from "@edumarketing/domain";

import { formatUndoBlocked, formatUnselectWarning } from "../ReviewPage.utils";
import type { ChangeRowProps } from "./ChangeRow.types";

export const useChangeRow = (props: ChangeRowProps) => {
  const { change, shared } = props;
  const { pendingChanges, selectedIds, pendingUnselect, errorMessagesByChange } = shared;
  const { onToggleSelection, onUndo, onRestore } = shared;

  const undoState = canUndoChange(change.id, pendingChanges);
  const isUnselectPending = pendingUnselect?.changeId === change.id;

  const onToggleHandler = useCallback(() => onToggleSelection(change.id), [onToggleSelection, change.id]);
  const onUndoHandler = useCallback(() => onUndo(change.id), [onUndo, change.id]);
  const onRestoreHandler = useCallback(() => onRestore(change), [onRestore, change]);

  return {
    isSelected: selectedIds.includes(change.id),
    undoState,
    undoReason: undoState.canUndo ? null : formatUndoBlocked(undoState.dependentCount),
    unselectWarning: isUnselectPending ? formatUnselectWarning(pendingUnselect.dependentIds.length) : null,
    errorMessages: errorMessagesByChange[change.id] ?? [],
    onToggleHandler,
    onUndoHandler,
    onRestoreHandler,
  };
};
