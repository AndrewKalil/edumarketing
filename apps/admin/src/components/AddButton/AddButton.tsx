import { Button, Tooltip } from "antd";
import { Plus } from "lucide-react";

import { ADD_BUTTON_ICON_SIZE } from "./AddButton.constants";
import styles from "./AddButton.module.scss";
import type { AddButtonProps } from "./AddButton.types";

// The primary create action: a themed round icon-only plus whose label is the tooltip. One size on desktop; a floating 56px button below md.
export const AddButton = (props: AddButtonProps) => {
  const { label, onClick, isDisabled = false } = props;

  return (
    <Tooltip title={label} placement="bottomRight">
      <Button
        type="primary"
        className={styles.button}
        aria-label={label}
        disabled={isDisabled}
        icon={<Plus size={ADD_BUTTON_ICON_SIZE} aria-hidden="true" />}
        onClick={onClick}
      />
    </Tooltip>
  );
};
