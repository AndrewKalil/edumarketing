import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";

import { useOverlayRows } from "~providers";
import { COURSE_GRADES_QUERY_KEYS, COURSE_GRADES_TABLE, getCourseGrades } from "~services";

import { useCurrentSchool } from "../useCurrentSchool";
import { normalizeCourseGrade } from "./useCourseGrades.utils";
import type { NormalizeCourseGradeInput } from "./useCourseGrades.types";

// Which grades each course is taught in, with its books and curriculum, as I see them (live plus my draft).
// The table has no archive or order columns, so it is overlaid directly rather than through useOverlayTable.
export const useCourseGrades = () => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";

  const { data: liveRows = [], isLoading } = useQuery({
    queryKey: COURSE_GRADES_QUERY_KEYS.list(schoolId),
    queryFn: () => getCourseGrades(schoolId),
    enabled: schoolId !== "",
    refetchOnWindowFocus: false,
  });
  const overlayRows = useOverlayRows<NormalizeCourseGradeInput>({ liveRows, tableName: COURSE_GRADES_TABLE, keyField: "id" });

  const courseGrades = useMemo(() => overlayRows.map((overlayRow) => normalizeCourseGrade(overlayRow.row)), [overlayRows]);
  const newRowIds = useMemo(
    () => new Set(overlayRows.filter((overlayRow) => overlayRow.isNew).map((overlayRow) => overlayRow.row.id)),
    [overlayRows],
  );

  return { courseGrades, newRowIds, isLoading };
};
