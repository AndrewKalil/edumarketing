import { ACHIEVEMENTS_QUERY_KEYS, ACHIEVEMENTS_TABLE, getAchievements } from "~services";
import type { Achievement } from "~services";

import { useCurrentSchool } from "../useCurrentSchool";
import { useOverlayTable } from "../useOverlayTable";
import { normalizeAchievement } from "./useAchievements.utils";

// The school's achievements as I see them: live plus my draft. `achievements` hides the archived ones; `allAchievements`
// keeps them for the Archived filter.
export const useAchievements = () => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";

  const { rows: achievements, allRows: allAchievements, newRowIds, isLoading } = useOverlayTable<Achievement>({
    tableName: ACHIEVEMENTS_TABLE,
    schoolId,
    queryKey: ACHIEVEMENTS_QUERY_KEYS.list(schoolId),
    queryFn: () => getAchievements(schoolId),
    normalize: normalizeAchievement,
  });

  return { achievements, allAchievements, newRowIds, isLoading };
};
