import { useMemo } from "react";
import { useLocation } from "react-router-dom";

import { usePermissions } from "~hooks";

import { getActiveSection } from "../SectionLayout.utils";
import type { UseSectionItemsOptions } from "../SectionLayout.types";

// The sections this person can open, in menu order, and the one the page is on.
export const useSectionItems = (options: UseSectionItemsOptions) => {
  const { items: allItems, rootSegment } = options;
  const { pathname } = useLocation();
  const { can } = usePermissions();

  const items = useMemo(() => allItems.filter((item) => item.sectionKey === undefined || can.editSection(item.sectionKey)), [allItems, can]);
  const activeSection = getActiveSection({ pathname, items, rootSegment });

  return { items, activeSection };
};
