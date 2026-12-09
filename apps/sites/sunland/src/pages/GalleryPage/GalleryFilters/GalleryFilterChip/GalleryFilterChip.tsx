import { useCallback } from "react";
import cn from "classnames";

import styles from "../GalleryFilters.module.scss";
import type { GalleryFilterChipProps } from "./GalleryFilterChip.types";

export const GalleryFilterChip = (props: GalleryFilterChipProps) => {
  const { categoryId, label, isActive, onSelect } = props;

  const onClickHandler = useCallback(() => onSelect(categoryId), [categoryId, onSelect]);

  return (
    <li>
      <button aria-pressed={isActive} className={cn(styles.chip, isActive && styles.active)} onClick={onClickHandler} type="button">
        {label}
      </button>
    </li>
  );
};
