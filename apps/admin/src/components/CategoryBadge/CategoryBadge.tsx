import { resolveCategoryStyle } from "@edumarketing/domain";
import type { CSSProperties } from "react";

import { CategoryIcon } from "../CategoryIcon";
import { CATEGORY_BADGE_ICON_SIZE } from "./CategoryBadge.constants";
import styles from "./CategoryBadge.module.scss";
import type { CategoryBadgeProps } from "./CategoryBadge.types";

// The category's icon on its tint, as the website shows it. A null icon or colour shows the default.
export const CategoryBadge = (props: CategoryBadgeProps) => {
  const { icon, colour } = props;
  const style = resolveCategoryStyle({ icon, colour });
  const badgeStyle = {
    "--badge-bg": `var(--category-${style.colour}-bg)`,
    "--badge-fg": `var(--category-${style.colour}-fg)`,
  } as CSSProperties;

  return (
    <span className={styles.badge} style={badgeStyle}>
      <CategoryIcon name={style.icon} size={CATEGORY_BADGE_ICON_SIZE} />
    </span>
  );
};
