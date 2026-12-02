import { useMemo } from "react";

import { ATHLETICS_FALLBACK_LABEL, getNavigationGroups } from "~constants";
import { useSchool } from "~providers";
import type { NavGroup } from "~constants";

export const useNavigationGroups = (): NavGroup[] => {
  const { athleticsName } = useSchool();
  return useMemo(() => getNavigationGroups(athleticsName ?? ATHLETICS_FALLBACK_LABEL), [athleticsName]);
};
