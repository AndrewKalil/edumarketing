import { GRADES_QUERY_KEYS, GRADES_TABLE, getGrades } from "~services";
import type { Grade } from "~services";

import { useCurrentSchool } from "../useCurrentSchool";
import { useOverlayTable } from "../useOverlayTable";
import { normalizeGrade } from "./useGrades.utils";

// The school's grades as I see them (live plus my draft, archived hidden), in school order.
export const useGrades = () => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";

  const { rows: grades, newRowIds, isLoading } = useOverlayTable<Grade>({
    tableName: GRADES_TABLE,
    schoolId,
    queryKey: GRADES_QUERY_KEYS.list(schoolId),
    queryFn: () => getGrades(schoolId),
    normalize: normalizeGrade,
  });

  return { grades, newRowIds, isLoading };
};
