import { useCallback, useMemo } from "react";
import { HONOURS_FEATURED_MAX, getYearLabelSuggestions, isHonoursFeaturedLimitReached } from "@edumarketing/domain";
import { useQuery } from "@tanstack/react-query";

import { useCurrentSchool } from "~hooks";
import { ACHIEVEMENTS_QUERY_KEYS, SCHOOL_YEARS_QUERY_KEYS, getAchievements, getSchoolYears } from "~services";

import type { HonourDialogProps } from "./HonourDialog.types";

// The dialog's derived data: how many highlights are taken, and the year labels worth suggesting. The database cap
// stays the real rule; the switch only mirrors it.
export const useHonourDialog = (props: HonourDialogProps) => {
  const { entry, honours, onClose, onArchive, onDelete } = props;
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";
  const honourId = entry?.id ?? "";

  const { data: schoolYears = [] } = useQuery({
    queryKey: SCHOOL_YEARS_QUERY_KEYS.list(schoolId),
    queryFn: () => getSchoolYears(schoolId),
    enabled: schoolId !== "",
    refetchOnWindowFocus: false,
  });
  // Honours and achievements share the website's year labels, so both lists feed the suggestions.
  const { data: achievements = [] } = useQuery({
    queryKey: ACHIEVEMENTS_QUERY_KEYS.list(schoolId),
    queryFn: () => getAchievements(schoolId),
    enabled: schoolId !== "",
    refetchOnWindowFocus: false,
  });

  const yearSuggestions = useMemo(() => {
    const currentYearLabel = schoolYears.find((year) => year.isCurrent && year.archivedAt === null)?.label ?? null;
    const usedLabels = [...honours, ...achievements].map((row) => row.yearLabel);
    return getYearLabelSuggestions(usedLabels, currentYearLabel);
  }, [schoolYears, honours, achievements]);

  const featuredCount = useMemo(
    () => honours.filter((honour) => honour.isFeatured && honour.archivedAt === null).length,
    [honours],
  );
  const isFeaturedBlocked = isHonoursFeaturedLimitReached(honours) && !(entry?.isFeatured ?? false);

  const onArchiveHandler = useCallback(() => onArchive(honourId), [onArchive, honourId]);

  const onDeleteHandler = useCallback(() => {
    onDelete(honourId);
    onClose();
  }, [onDelete, onClose, honourId]);

  return {
    honourId,
    yearSuggestions,
    featuredCount,
    featuredMax: HONOURS_FEATURED_MAX,
    isFeaturedBlocked,
    onArchiveHandler,
    onDeleteHandler,
  };
};
