import { Button, Tooltip } from "antd";
import { Plus } from "lucide-react";

import { ADD_BUTTON_ICON_SIZE } from "./AddButton.constants";
import type { AddButtonProps } from "./AddButton.types";

// The primary create action: a themed round icon-only plus whose label is the tooltip. One size everywhere.
export const AddButton = (props: AddButtonProps) => {
  const { label, onClick, isDisabled = false } = props;

  return (
    <Tooltip title={label} placement="bottomRight">
      <Button
        type="primary"
        shape="circle"
        aria-label={label}
        disabled={isDisabled}
        icon={<Plus size={ADD_BUTTON_ICON_SIZE} aria-hidden="true" />}
        onClick={onClick}
      />
    </Tooltip>
  );
};
