import { COURSE_CATEGORIES_QUERY_KEYS, COURSE_CATEGORIES_TABLE, getCourseCategories } from "~services";
import type { CourseCategory } from "~services";

import { useCurrentSchool } from "../useCurrentSchool";
import { useOverlayTable } from "../useOverlayTable";
import { normalizeCourseCategory } from "./useCourseCategories.utils";

// The school's course categories as I see them (live plus my draft, archived hidden), in website order.
export const useCourseCategories = () => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";

  const { rows: categories, newRowIds, isLoading } = useOverlayTable<CourseCategory>({
    tableName: COURSE_CATEGORIES_TABLE,
    schoolId,
    queryKey: COURSE_CATEGORIES_QUERY_KEYS.list(schoolId),
    queryFn: () => getCourseCategories(schoolId),
    normalize: normalizeCourseCategory,
  });

  return { categories, newRowIds, isLoading };
};
