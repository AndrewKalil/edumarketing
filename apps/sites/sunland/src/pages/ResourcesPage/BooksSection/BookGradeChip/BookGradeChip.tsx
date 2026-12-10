import { useCallback } from "react";
import cn from "classnames";

import styles from "./BookGradeChip.module.scss";
import type { BookGradeChipProps } from "./BookGradeChip.types";

export const BookGradeChip = (props: BookGradeChipProps) => {
  const { gradeId, label, isActive, onSelect } = props;

  const onClickHandler = useCallback(() => onSelect(gradeId), [gradeId, onSelect]);

  return (
    <li>
      <button aria-pressed={isActive} className={cn(styles.chip, isActive && styles.active)} onClick={onClickHandler} type="button">
        {label}
      </button>
    </li>
  );
};
