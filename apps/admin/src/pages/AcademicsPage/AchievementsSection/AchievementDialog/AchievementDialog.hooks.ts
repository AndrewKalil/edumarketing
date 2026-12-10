import { useCallback, useMemo } from "react";
import { ACHIEVEMENTS_FEATURED_MAX, getYearLabelSuggestions, isFeaturedLimitReached } from "@edumarketing/domain";
import { useQuery } from "@tanstack/react-query";

import { useCurrentSchool } from "~hooks";
import { HONOURS_QUERY_KEYS, SCHOOL_YEARS_QUERY_KEYS, getHonours, getSchoolYears } from "~services";

import type { AchievementDialogProps } from "./AchievementDialog.types";

// The dialog's derived data: how many highlights are taken, and the year labels worth suggesting. The database cap
// stays the real rule; the switch only mirrors it.
export const useAchievementDialog = (props: AchievementDialogProps) => {
  const { entry, achievements, onClose, onArchive, onDelete } = props;
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";
  const achievementId = entry?.id ?? "";

  const { data: schoolYears = [] } = useQuery({
    queryKey: SCHOOL_YEARS_QUERY_KEYS.list(schoolId),
    queryFn: () => getSchoolYears(schoolId),
    enabled: schoolId !== "",
    refetchOnWindowFocus: false,
  });
  const { data: honours = [] } = useQuery({
    queryKey: HONOURS_QUERY_KEYS.list(schoolId),
    queryFn: () => getHonours(schoolId),
    enabled: schoolId !== "",
    refetchOnWindowFocus: false,
  });

  const yearSuggestions = useMemo(() => {
    const currentYearLabel = schoolYears.find((year) => year.isCurrent && year.archivedAt === null)?.label ?? null;
    const usedLabels = [...achievements, ...honours].map((row) => row.yearLabel);
    return getYearLabelSuggestions(usedLabels, currentYearLabel);
  }, [schoolYears, achievements, honours]);

  const featuredCount = useMemo(
    () => achievements.filter((achievement) => achievement.isFeatured && achievement.archivedAt === null).length,
    [achievements],
  );
  const isFeaturedBlocked = isFeaturedLimitReached(achievements) && !(entry?.isFeatured ?? false);

  const onArchiveHandler = useCallback(() => onArchive(achievementId), [onArchive, achievementId]);

  const onDeleteHandler = useCallback(() => {
    onDelete(achievementId);
    onClose();
  }, [onDelete, onClose, achievementId]);

  return {
    achievementId,
    yearSuggestions,
    featuredCount,
    featuredMax: ACHIEVEMENTS_FEATURED_MAX,
    isFeaturedBlocked,
    onArchiveHandler,
    onDeleteHandler,
  };
};
