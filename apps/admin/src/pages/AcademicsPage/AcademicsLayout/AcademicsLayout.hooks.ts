import { useCallback, useState } from "react";
import { useLocation } from "react-router-dom";

import { useSetTitleMenu } from "~hooks";

import { isCoursePagePath } from "../AcademicsPage.utils";
import { useAcademicsSections } from "../hooks";

// On phones the menu is a bottom sheet opened from the section name in the top bar. A course's page has no menu: it
// takes the full width for its grades area.
export const useAcademicsLayout = () => {
  const { pathname } = useLocation();
  const { items, activeSection } = useAcademicsSections();
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const isMenuHidden = isCoursePagePath(pathname);

  const onOpenSheetHandler = useCallback(() => setIsSheetOpen(true), []);
  const onCloseSheetHandler = useCallback(() => setIsSheetOpen(false), []);
  useSetTitleMenu(isMenuHidden ? null : onOpenSheetHandler);

  return { items, activeSection, isMenuHidden, isSheetOpen, onCloseSheetHandler };
};
