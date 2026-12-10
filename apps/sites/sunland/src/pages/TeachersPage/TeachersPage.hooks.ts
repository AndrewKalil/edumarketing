import { usePageData } from "~hooks";
import { createPageLoader } from "~utils";

import { TEACHERS_QUERY_KEY } from "./TeachersPage.constants";
import { getTeachers, getTeachersPageData } from "./TeachersPage.utils";

export const loadTeachersPage = createPageLoader(getTeachersPageData);

export const useTeachersPage = () => {
  const data = usePageData({ queryKey: TEACHERS_QUERY_KEY, queryFn: getTeachersPageData });
  return { teachers: getTeachers(data) };
};
