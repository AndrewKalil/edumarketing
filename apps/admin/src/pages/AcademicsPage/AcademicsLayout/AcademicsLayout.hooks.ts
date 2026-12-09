import { useCallback, useState } from "react";

import { useSetTitleMenu } from "~hooks";

import { useAcademicsSections } from "../hooks";

// On phones the menu is a bottom sheet opened from the section name in the top bar.
export const useAcademicsLayout = () => {
  const { items, activeSection } = useAcademicsSections();
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const onOpenSheetHandler = useCallback(() => setIsSheetOpen(true), []);
  const onCloseSheetHandler = useCallback(() => setIsSheetOpen(false), []);
  useSetTitleMenu(onOpenSheetHandler);

  return { items, activeSection, isSheetOpen, onCloseSheetHandler };
};
