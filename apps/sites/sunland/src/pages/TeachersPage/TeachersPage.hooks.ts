import { usePageData } from "~hooks";
import { getPeople } from "~services";
import { createPageLoader } from "~utils";

import { TEACHERS_QUERY_KEY } from "./TeachersPage.constants";
import { getTeachers } from "./TeachersPage.utils";

export const loadTeachersPage = createPageLoader(getPeople);

export const useTeachersPage = () => {
  const people = usePageData({ queryKey: TEACHERS_QUERY_KEY, queryFn: getPeople });
  return { teachers: getTeachers(people ?? []) };
};
