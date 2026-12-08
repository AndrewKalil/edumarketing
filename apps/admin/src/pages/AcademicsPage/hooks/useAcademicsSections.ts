import { useMemo } from "react";
import { useLocation } from "react-router-dom";

import { usePermissions } from "~hooks";

import { ACADEMICS_SECTIONS } from "../AcademicsPage.constants";
import { getActiveSection } from "../AcademicsPage.utils";

// The sections this person can open, in menu order, and the one the page is on.
export const useAcademicsSections = () => {
  const { pathname } = useLocation();
  const { can } = usePermissions();

  const items = useMemo(() => ACADEMICS_SECTIONS.filter((item) => can.editSection(item.sectionKey)), [can]);
  const activeSection = getActiveSection(pathname, items);

  return { items, activeSection };
};
