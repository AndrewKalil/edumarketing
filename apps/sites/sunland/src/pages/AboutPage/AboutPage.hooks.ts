import { usePageData } from "~hooks";
import { createPageLoader } from "~utils";

import { ABOUT_QUERY_KEY } from "./AboutPage.constants";
import { getAboutPageData, getAboutView } from "./AboutPage.utils";

export const loadAboutPage = createPageLoader(getAboutPageData);

export const useAboutPage = () => getAboutView(usePageData({ queryKey: ABOUT_QUERY_KEY, queryFn: getAboutPageData }));
