import { useEffect, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { AppRoute } from "~constants";
import { usePageData } from "~hooks";
import { createPageLoader } from "~utils";

import { ACADEMICS_QUERY_KEY, LEGACY_COURSES_HASH } from "./AcademicsPage.constants";
import { getAcademicsPageData, getAcademicsView } from "./AcademicsPage.utils";

export const loadAcademicsPage = createPageLoader(getAcademicsPageData);

export const useAcademicsPage = () => {
  const data = usePageData({ queryKey: ACADEMICS_QUERY_KEY, queryFn: getAcademicsPageData });
  return useMemo(() => getAcademicsView(data), [data]);
};

// Old links to /academics#courses (with or without ?grade= or ?subject=) move to the Courses page. A static host
// cannot redirect on a hash, so this runs after hydration; the pre-rendered page is unaffected.
export const useLegacyCoursesRedirect = () => {
  const { hash, search } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (hash === LEGACY_COURSES_HASH) navigate({ pathname: AppRoute.Courses, search }, { replace: true });
  }, [hash, search, navigate]);
};
