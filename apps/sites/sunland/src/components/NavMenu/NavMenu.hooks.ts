import { useMemo } from "react";

import { ATHLETICS_FALLBACK_LABEL, AppRoute, getNavigationGroups } from "~constants";
import { useSchool } from "~providers";
import { getAthleticsRequirements, getDivisionAnchors, getTopDivisions } from "~utils";
import type { NavGroup } from "~constants";

export const useNavigationGroups = (): NavGroup[] => {
  const { athleticsName, divisions, showAthleticsRequirements, athleticsRequirementsMd, hasBookLists, hasHandbooks, hasMinistry } = useSchool();
  return useMemo(() => {
    const topDivisions = getTopDivisions(divisions);
    const anchors = getDivisionAnchors(topDivisions);
    const divisionLinks = topDivisions.map(({ division }) => ({
      label: division.name,
      to: `${AppRoute.Academics}#${anchors[division.id]}`,
    }));
    const hasJoinSection = getAthleticsRequirements({ isShown: showAthleticsRequirements, markdown: athleticsRequirementsMd }) !== "";
    return getNavigationGroups({ athleticsLabel: athleticsName ?? ATHLETICS_FALLBACK_LABEL, divisionLinks, hasJoinSection, hasBookLists, hasHandbooks, hasMinistry });
  }, [athleticsName, divisions, showAthleticsRequirements, athleticsRequirementsMd, hasBookLists, hasHandbooks, hasMinistry]);
};
