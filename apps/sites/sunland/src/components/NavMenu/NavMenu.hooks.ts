import { useMemo } from "react";

import { ATHLETICS_FALLBACK_LABEL, AppRoute, getNavigationGroups } from "~constants";
import { useSchool } from "~providers";
import { getDivisionAnchors, getTopDivisions } from "~utils";
import type { NavGroup } from "~constants";

export const useNavigationGroups = (): NavGroup[] => {
  const { athleticsName, divisions } = useSchool();
  return useMemo(() => {
    const topDivisions = getTopDivisions(divisions);
    const anchors = getDivisionAnchors(topDivisions);
    const divisionLinks = topDivisions.map(({ division }) => ({
      label: division.name,
      to: `${AppRoute.Academics}#${anchors[division.id]}`,
    }));
    return getNavigationGroups({ athleticsLabel: athleticsName ?? ATHLETICS_FALLBACK_LABEL, divisionLinks });
  }, [athleticsName, divisions]);
};
