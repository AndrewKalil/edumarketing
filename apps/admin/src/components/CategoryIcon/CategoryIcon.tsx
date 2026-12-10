import { createElement } from "react";
import { resolveCategoryIcon } from "@edumarketing/domain";

import { CATEGORY_ICON_COMPONENTS } from "~constants";

import type { CategoryIconProps } from "./CategoryIcon.types";

// Renders a stored icon name; an empty or unknown name shows the default icon.
export const CategoryIcon = (props: CategoryIconProps) => {
  const { name, size } = props;

  return createElement(CATEGORY_ICON_COMPONENTS[resolveCategoryIcon(name)], { size, "aria-hidden": true });
};
