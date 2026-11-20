import { useCallback, useMemo } from "react";

import type { ChangeGroupProps } from "./ChangeGroup.types";

// The group checkbox: checked when every change of the item is selected, half-checked when only some are.
export const useChangeGroup = (props: ChangeGroupProps) => {
  const { group, shared } = props;
  const { selectedIds, onToggleGroup } = shared;

  const changeIds = useMemo(() => group.changes.map((change) => change.id), [group.changes]);
  const selectedCount = changeIds.filter((id) => selectedIds.includes(id)).length;

  const onToggleHandler = useCallback(() => onToggleGroup(changeIds), [onToggleGroup, changeIds]);

  return {
    isChecked: changeIds.length > 0 && selectedCount === changeIds.length,
    isIndeterminate: selectedCount > 0 && selectedCount < changeIds.length,
    onToggleHandler,
  };
};
