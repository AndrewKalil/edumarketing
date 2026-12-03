import { usePageData } from "~hooks";
import { createPageLoader } from "~utils";

import { ADMISSIONS_QUERY_KEY } from "./AdmissionsPage.constants";
import { getAdmissionsPageData, getAdmissionsView } from "./AdmissionsPage.utils";

export const loadAdmissionsPage = createPageLoader(getAdmissionsPageData);

export const useAdmissionsPage = () => getAdmissionsView(usePageData({ queryKey: ADMISSIONS_QUERY_KEY, queryFn: getAdmissionsPageData }));
