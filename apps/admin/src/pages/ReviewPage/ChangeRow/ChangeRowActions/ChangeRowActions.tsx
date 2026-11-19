import { Button, Dropdown } from "antd";
import { Ellipsis } from "lucide-react";

import { CHANGE_ROW_ACTION_COPY, CHANGE_ROW_ACTIONS_ICON_SIZE } from "./ChangeRowActions.constants";
import { useChangeRowActions } from "./ChangeRowActions.hooks";
import type { ChangeRowActionsProps } from "./ChangeRowActions.types";

// Undo and Restore to here: two buttons on wide screens, one overflow menu on narrow ones.
export const ChangeRowActions = (props: ChangeRowActionsProps) => {
  const { canUndo, isDisabled, onUndo, onRestore } = props;
  const { isMobile, menuItems } = useChangeRowActions(props);

  if (isMobile) {
    return (
      <Dropdown menu={{ items: menuItems }} trigger={["click"]}>
        <Button
          aria-label={CHANGE_ROW_ACTION_COPY.more}
          icon={<Ellipsis size={CHANGE_ROW_ACTIONS_ICON_SIZE} />}
          disabled={isDisabled}
        />
      </Dropdown>
    );
  }

  return (
    <div className="flex gap-2">
      <Button size="small" disabled={isDisabled || !canUndo} onClick={onUndo}>
        {CHANGE_ROW_ACTION_COPY.undo}
      </Button>
      <Button size="small" disabled={isDisabled} onClick={onRestore}>
        {CHANGE_ROW_ACTION_COPY.restore}
      </Button>
    </div>
  );
};
