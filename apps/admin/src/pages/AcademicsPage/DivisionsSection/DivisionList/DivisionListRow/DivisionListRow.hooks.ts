import { useCallback, useMemo } from "react";
import type { MenuProps } from "antd";

import { DIVISION_LIST_INDENT_PX, DIVISION_MENU_POSITIONS, DIVISIONS_COPY, DivisionMenuAction } from "../../DivisionsSection.constants";
import type { DivisionListRowProps } from "./DivisionListRow.types";

export const useDivisionListRow = (props: DivisionListRowProps) => {
  const { item, isReadOnly, onEdit, onInsert } = props;
  const divisionId = item.view.division.id;

  const menuItems = useMemo<MenuProps["items"]>(
    () => [
      { key: DivisionMenuAction.AddAbove, label: DIVISIONS_COPY.menuAddAbove, disabled: isReadOnly },
      { key: DivisionMenuAction.AddBeside, label: DIVISIONS_COPY.menuAddBeside, disabled: isReadOnly },
      { key: DivisionMenuAction.AddUnder, label: DIVISIONS_COPY.menuAddUnder, disabled: isReadOnly },
      { key: DivisionMenuAction.Edit, label: DIVISIONS_COPY.menuEdit },
    ],
    [isReadOnly],
  );

  const onEditHandler = useCallback(() => onEdit(divisionId), [onEdit, divisionId]);

  const onMenuClickHandler = useCallback<NonNullable<MenuProps["onClick"]>>(
    (info) => {
      const action = Object.values(DivisionMenuAction).find((value) => value === info.key);
      const position = action === undefined ? undefined : DIVISION_MENU_POSITIONS[action];
      if (position !== undefined) {
        onInsert(divisionId, position);
        return;
      }
      if (action === DivisionMenuAction.Edit) onEdit(divisionId);
    },
    [onInsert, onEdit, divisionId],
  );

  return { menuItems, indent: item.depth * DIVISION_LIST_INDENT_PX, onEditHandler, onMenuClickHandler };
};
