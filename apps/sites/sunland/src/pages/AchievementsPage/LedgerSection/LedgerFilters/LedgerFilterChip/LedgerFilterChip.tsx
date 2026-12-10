import { useCallback } from "react";
import cn from "classnames";

import styles from "../LedgerFilters.module.scss";
import type { LedgerFilterChipProps } from "./LedgerFilterChip.types";

export const LedgerFilterChip = (props: LedgerFilterChipProps) => {
  const { filter, label, isActive, onSelect } = props;

  const onClickHandler = useCallback(() => onSelect(filter), [filter, onSelect]);

  return (
    <li>
      <button aria-pressed={isActive} className={cn(styles.chip, isActive && styles.active)} onClick={onClickHandler} type="button">
        {label}
      </button>
    </li>
  );
};
