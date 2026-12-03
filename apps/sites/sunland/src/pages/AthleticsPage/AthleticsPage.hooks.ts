import { usePageData } from "~hooks";
import { createPageLoader } from "~utils";

import { ATHLETICS_QUERY_KEY } from "./AthleticsPage.constants";
import { getAthleticsPageData, getAthleticsView } from "./AthleticsPage.utils";

export const loadAthleticsPage = createPageLoader(getAthleticsPageData);

export const useAthleticsPage = () => getAthleticsView(usePageData({ queryKey: ATHLETICS_QUERY_KEY, queryFn: getAthleticsPageData }));
