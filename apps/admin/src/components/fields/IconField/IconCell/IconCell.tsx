import cn from "classnames";

import { CategoryIcon } from "../../../CategoryIcon";
import { ICON_FIELD_CELL_ICON_SIZE } from "../IconField.constants";
import styles from "./IconCell.module.scss";
import type { IconCellProps } from "./IconCell.types";

export const IconCell = (props: IconCellProps) => {
  const { icon, isSelected, onClick } = props;

  return (
    <button
      type="button"
      data-icon-cell
      value={icon.name}
      title={icon.label}
      aria-label={icon.label}
      aria-pressed={isSelected}
      className={cn(styles.cell, isSelected && styles.selected)}
      onClick={onClick}
    >
      <CategoryIcon name={icon.name} size={ICON_FIELD_CELL_ICON_SIZE} />
    </button>
  );
};
