import { usePageData } from "~hooks";
import { createPageLoader } from "~utils";

import { ACADEMICS_QUERY_KEY } from "./AcademicsPage.constants";
import { getAcademicsPageData, getAcademicsView } from "./AcademicsPage.utils";

export const loadAcademicsPage = createPageLoader(getAcademicsPageData);

export const useAcademicsPage = () => getAcademicsView(usePageData({ queryKey: ACADEMICS_QUERY_KEY, queryFn: getAcademicsPageData }));
