import { useCallback, useMemo } from "react";

import type { BrandColourRowProps } from "./BrandColourRow.types";

// Colours and the tokens derived from them are selected and undone as one, so they cannot drift apart.
export const useBrandColourRow = (props: BrandColourRowProps) => {
  const { changes, shared } = props;
  const { selectedIds, errorMessagesByChange, onToggleGroup, onUndoMany } = shared;

  const changeIds = useMemo(() => changes.map((change) => change.id), [changes]);
  const selectedCount = changeIds.filter((id) => selectedIds.includes(id)).length;

  const onToggleHandler = useCallback(() => onToggleGroup(changeIds), [onToggleGroup, changeIds]);
  const onUndoHandler = useCallback(() => onUndoMany(changeIds), [onUndoMany, changeIds]);

  return {
    isChecked: selectedCount === changeIds.length,
    isIndeterminate: selectedCount > 0 && selectedCount < changeIds.length,
    errorMessages: [...new Set(changeIds.flatMap((id) => errorMessagesByChange[id] ?? []))],
    onToggleHandler,
    onUndoHandler,
  };
};
