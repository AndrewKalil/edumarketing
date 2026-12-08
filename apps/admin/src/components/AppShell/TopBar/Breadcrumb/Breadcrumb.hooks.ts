import { usePageTitle } from "@kalortech/shared-components";
import { useLocation } from "react-router-dom";

import { NAVIGATION_ITEMS } from "~constants";
import { useTopBarActions } from "~hooks";
import { isNavigationPathActive } from "~utils";

// Crumbs: the active menu section, then the page title when it adds something ("Lunch menus / Week of Mon 16 Nov").
// The shortest matching menu path is the section, so "Academics / People" keeps Academics as the parent crumb.
// titleAdornment is rendered next to the current label — used for status badges and counts.
export const useBreadcrumb = () => {
  const { pathname } = useLocation();
  const { pageTitle, titleAdornment } = usePageTitle();
  const { titleMenuHandler } = useTopBarActions();

  const section = NAVIGATION_ITEMS.filter((item) => isNavigationPathActive(pathname, item.path)).sort(
    (first, second) => first.path.length - second.path.length,
  )[0];

  const sectionLabel = section?.label;
  const hasDistinctTitle = Boolean(pageTitle) && pageTitle !== sectionLabel;

  return {
    sectionPath: section?.path,
    sectionLabel,
    currentLabel: hasDistinctTitle || !sectionLabel ? pageTitle : sectionLabel,
    hasParentCrumb: Boolean(sectionLabel) && hasDistinctTitle,
    titleAdornment,
    titleMenuHandler,
  };
};
