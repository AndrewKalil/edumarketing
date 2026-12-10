import { useCallback, useState } from "react";

import { useSetTitleMenu } from "~hooks";

import { useSectionItems } from "./useSectionItems";
import type { UseSectionItemsOptions } from "../SectionLayout.types";

// On phones the menu is a bottom sheet opened from the section name in the top bar.
export const useSectionLayout = (options: UseSectionItemsOptions) => {
  const { items, activeSection } = useSectionItems(options);
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const onOpenSheetHandler = useCallback(() => setIsSheetOpen(true), []);
  const onCloseSheetHandler = useCallback(() => setIsSheetOpen(false), []);
  useSetTitleMenu(onOpenSheetHandler);

  return { items, activeSection, isSheetOpen, onCloseSheetHandler };
};
