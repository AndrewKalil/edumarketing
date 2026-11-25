import { useCallback, useEffect, useMemo } from "react";
import type { MenuProps } from "antd";

import { REPEATER_COPY, RepeaterMenuKey } from "../RepeaterCard.constants";
import { getRepeaterInputId } from "../RepeaterCard.utils";
import type { RepeaterRowBase, RepeaterRowProps } from "../RepeaterCard.types";

export const useRepeaterRow = <TRow extends RepeaterRowBase>(props: RepeaterRowProps<TRow>) => {
  const { row, index, total, tableName, columns, shouldFocus, onFocused, onMove, onDuplicate, onRemove } = props;
  const firstField = columns[0]?.field ?? "";

  // A row that was just added: put the cursor in its first field once.
  useEffect(() => {
    if (!shouldFocus) return;
    document.getElementById(getRepeaterInputId({ tableName, rowId: row.id, field: firstField }))?.focus();
    onFocused();
  }, [shouldFocus, tableName, row.id, firstField, onFocused]);

  const menuItems = useMemo<MenuProps["items"]>(
    () => [
      { key: RepeaterMenuKey.MoveUp, label: REPEATER_COPY.moveUp, disabled: index === 0 },
      { key: RepeaterMenuKey.MoveDown, label: REPEATER_COPY.moveDown, disabled: index === total - 1 },
      { key: RepeaterMenuKey.Duplicate, label: REPEATER_COPY.duplicate },
      { key: RepeaterMenuKey.Remove, label: REPEATER_COPY.remove, danger: true },
    ],
    [index, total],
  );

  const onMenuClickHandler = useCallback<NonNullable<MenuProps["onClick"]>>(
    (info) => {
      const { key } = info;
      if (key === RepeaterMenuKey.MoveUp) onMove(row, -1);
      else if (key === RepeaterMenuKey.MoveDown) onMove(row, 1);
      else if (key === RepeaterMenuKey.Duplicate) onDuplicate(row);
      else if (key === RepeaterMenuKey.Remove) onRemove(row);
    },
    [row, onMove, onDuplicate, onRemove],
  );

  return { menuItems, onMenuClickHandler };
};
