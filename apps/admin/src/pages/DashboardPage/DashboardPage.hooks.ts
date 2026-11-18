import { useMemo } from "react";
import { getAllowedSections, getDashboardVariant } from "@edumarketing/domain";

import { usePermissions } from "~hooks";

import { QUICK_ACTION_SECTIONS } from "./DashboardPage.constants";

export const useDashboard = () => {
  const { membership, can } = usePermissions();

  return useMemo(() => {
    const allowedSections = getAllowedSections(membership);
    return {
      variant: getDashboardVariant(membership),
      allowedSections,
      quickActionSections: QUICK_ACTION_SECTIONS.filter((section) => allowedSections.includes(section)),
      hasPlatformCard: can.managePlatform(),
    };
  }, [membership, can]);
};
