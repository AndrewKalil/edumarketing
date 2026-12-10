import { createElement } from "react";
import { resolveCategoryStyle } from "@edumarketing/domain";
import cn from "classnames";
import type { CSSProperties } from "react";

import { CATEGORY_ICON_COMPONENTS } from "~constants";

import { CATEGORY_BADGE_ICON_SIZES, CategoryBadgeSize } from "./CategoryBadge.constants";
import styles from "./CategoryBadge.module.scss";
import type { CategoryBadgeProps } from "./CategoryBadge.types";

// The subject area's icon on its colour tint. Decorative: the name beside it carries the meaning.
// A null icon or colour shows the defaults.
export const CategoryBadge = (props: CategoryBadgeProps) => {
  const { icon, colour, size = CategoryBadgeSize.Small } = props;
  const style = resolveCategoryStyle({ icon, colour });
  const badgeStyle = {
    "--badge-bg": `var(--category-${style.colour}-bg)`,
    "--badge-fg": `var(--category-${style.colour}-fg)`,
  } as CSSProperties;

  return (
    <span aria-hidden="true" className={cn(styles.badge, styles[size])} style={badgeStyle}>
      {createElement(CATEGORY_ICON_COMPONENTS[style.icon], { size: CATEGORY_BADGE_ICON_SIZES[size] })}
    </span>
  );
};
