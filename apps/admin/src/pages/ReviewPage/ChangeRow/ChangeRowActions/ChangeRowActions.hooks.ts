import { useMemo } from "react";
import { Grid } from "antd";

import { CHANGE_ROW_ACTION_COPY, RowAction } from "./ChangeRowActions.constants";
import type { ChangeRowActionsProps } from "./ChangeRowActions.types";

export const useChangeRowActions = (props: ChangeRowActionsProps) => {
  const { canUndo, onUndo, onRestore } = props;
  const screens = Grid.useBreakpoint();

  const menuItems = useMemo(
    () => [
      { key: RowAction.Undo, label: CHANGE_ROW_ACTION_COPY.undo, disabled: !canUndo, onClick: onUndo },
      { key: RowAction.Restore, label: CHANGE_ROW_ACTION_COPY.restore, onClick: onRestore },
    ],
    [canUndo, onUndo, onRestore],
  );

  // Until the first measurement every breakpoint is undefined: render the wide layout.
  return { isMobile: screens.md === false, menuItems };
};
