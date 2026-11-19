import { usePageTitle } from "@kalortech/shared-components";
import { useLocation } from "react-router-dom";

import { NAVIGATION_ITEMS } from "~constants";

import { BREADCRUMB_PATH_SEPARATOR } from "./Breadcrumb.constants";

// Crumbs: the active menu section, then the page title when it adds something ("Lunch menus / Week of Mon 16 Nov").
// titleAdornment is rendered next to the current label — used for status badges and counts.
export const useBreadcrumb = () => {
  const { pathname } = useLocation();
  const { pageTitle, titleAdornment } = usePageTitle();

  const segments = pathname.split(BREADCRUMB_PATH_SEPARATOR);
  const section = NAVIGATION_ITEMS.find((item) => segments.includes(item.path.split(BREADCRUMB_PATH_SEPARATOR).pop() ?? ""));

  const sectionLabel = section?.label;
  const hasDistinctTitle = Boolean(pageTitle) && pageTitle !== sectionLabel;

  return {
    sectionPath: section?.path,
    sectionLabel,
    currentLabel: hasDistinctTitle || !sectionLabel ? pageTitle : sectionLabel,
    hasParentCrumb: Boolean(sectionLabel) && hasDistinctTitle,
    titleAdornment,
  };
};
