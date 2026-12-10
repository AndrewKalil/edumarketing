import { useMemo } from "react";
import { useParams, useSearchParams } from "react-router-dom";

import { AcademicsSearchParam } from "~constants";
import { useIsHydrated, usePageData } from "~hooks";
import { COURSE_QUERY_KEYS } from "~services";
import { createPageLoader } from "~utils";

import { SLUG_PARAM } from "./CoursePage.constants";
import { getCoursePageData, getCourseView } from "./CoursePage.utils";
import type { CourseLoaderArgs } from "./CoursePage.types";

export const loadCourseDetail = (args: CourseLoaderArgs) =>
  createPageLoader(() => getCoursePageData(args.params[SLUG_PARAM] ?? ""))();

// undefined while loading, null when the address has no visible course.
export const useCoursePage = () => {
  const slug = useParams()[SLUG_PARAM] ?? "";
  const data = usePageData({ queryKey: COURSE_QUERY_KEYS.bySlug(slug), queryFn: () => getCoursePageData(slug) });
  return useMemo(() => (data ? getCourseView(data) : data), [data]);
};

// "?grade=ID" when the visitor came from a grade-filtered list, so the way back keeps it. Empty until hydration.
export const useCourseGradeSearch = (): string => {
  const isHydrated = useIsHydrated();
  const gradeId = useSearchParams()[0].get(AcademicsSearchParam.Grade);
  return isHydrated && gradeId ? `?${AcademicsSearchParam.Grade}=${gradeId}` : "";
};
