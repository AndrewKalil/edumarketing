import cn from "classnames";

import { CategoryIcon } from "../../../CategoryIcon";
import { ICON_FIELD_COPY, ICON_FIELD_TRIGGER_ICON_SIZE } from "../IconField.constants";
import styles from "../IconField.module.scss";
import type { IconTriggerProps } from "./IconTrigger.types";

// The button that shows the current icon. Antd's Popover injects its own props and ref, so they pass through.
export const IconTrigger = (props: IconTriggerProps) => {
  const { id, iconName, iconLabel, isOpen, isReadOnly, ref, onClick, ...rest } = props;

  return (
    <button
      {...rest}
      ref={ref}
      id={id}
      type="button"
      className={styles.trigger}
      disabled={isReadOnly}
      aria-haspopup="dialog"
      aria-expanded={isOpen}
      onClick={onClick}
    >
      <span className={cn("flex", iconLabel === null && styles.dimmed)}>
        <CategoryIcon name={iconName} size={ICON_FIELD_TRIGGER_ICON_SIZE} />
      </span>
      <span className={cn(styles.label, iconLabel === null && styles.dimmed)}>
        {iconLabel ?? ICON_FIELD_COPY.defaultLabel}
      </span>
    </button>
  );
};
