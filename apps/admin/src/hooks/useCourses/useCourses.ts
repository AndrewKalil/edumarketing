import { useMemo } from "react";

import { COURSES_QUERY_KEYS, COURSES_TABLE, getCourses } from "~services";
import type { Course } from "~services";

import { useCurrentSchool } from "../useCurrentSchool";
import { useOverlayTable } from "../useOverlayTable";
import { normalizeCourse } from "./useCourses.utils";

// The school's courses as I see them (live plus my draft, archived hidden), and every slug in use, archived included.
export const useCourses = () => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";

  const { rows: courses, allRows, newRowIds, isLoading } = useOverlayTable<Course>({
    tableName: COURSES_TABLE,
    schoolId,
    queryKey: COURSES_QUERY_KEYS.list(schoolId),
    queryFn: () => getCourses(schoolId),
    normalize: normalizeCourse,
  });
  const takenSlugs = useMemo(() => new Set(allRows.map((course) => course.slug)), [allRows]);

  return { courses, takenSlugs, newRowIds, isLoading };
};
