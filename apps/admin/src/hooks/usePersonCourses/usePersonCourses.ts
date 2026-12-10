import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";

import { useOverlayRows } from "~providers";
import { PERSON_COURSES_QUERY_KEYS, PERSON_COURSES_TABLE, getPersonCourses } from "~services";

import { useCurrentSchool } from "../useCurrentSchool";
import { normalizePersonCourse } from "./usePersonCourses.utils";
import type { NormalizePersonCourseInput } from "./usePersonCourses.types";

// Which courses each person teaches, as I see them (live plus my draft). The table has no archive or order columns,
// so it is overlaid directly rather than through useOverlayTable.
export const usePersonCourses = () => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";

  const { data: liveRows = [], isLoading } = useQuery({
    queryKey: PERSON_COURSES_QUERY_KEYS.list(schoolId),
    queryFn: () => getPersonCourses(schoolId),
    enabled: schoolId !== "",
    refetchOnWindowFocus: false,
  });
  const overlayRows = useOverlayRows<NormalizePersonCourseInput>({
    liveRows,
    tableName: PERSON_COURSES_TABLE,
    keyField: "id",
  });

  const personCourses = useMemo(() => overlayRows.map((overlayRow) => normalizePersonCourse(overlayRow.row)), [overlayRows]);

  return { personCourses, isLoading };
};
