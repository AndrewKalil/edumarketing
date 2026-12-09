import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";

import { useCurrentSchool } from "~hooks";
import { SCHOOL_YEARS_QUERY_KEYS, getSchoolYears } from "~services";
import type { SchoolYear } from "~services";

const NO_YEARS: SchoolYear[] = [];

export const useGallerySchoolYears = () => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";
  const { data: years = NO_YEARS } = useQuery({
    queryKey: SCHOOL_YEARS_QUERY_KEYS.list(schoolId),
    queryFn: () => getSchoolYears(schoolId),
    enabled: schoolId !== "",
    refetchOnWindowFocus: false,
  });
  const activeYears = useMemo(() => years.filter((year) => year.archivedAt === null), [years]);
  const currentYear = useMemo(() => activeYears.find((year) => year.isCurrent) ?? null, [activeYears]);

  return { years: activeYears, currentYear };
};
