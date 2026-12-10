import { Navigate, useSearchParams } from "react-router-dom";

import { ABOUT_TAB_PARAM } from "../AboutPage.constants";
import { getAboutSectionFromTab } from "../AboutPage.utils";

// /about opens on Why us?. An old ?tab= link lands on the matching section.
export const AboutIndexRedirect = () => {
  const [searchParams] = useSearchParams();

  return <Navigate to={{ pathname: getAboutSectionFromTab(searchParams.get(ABOUT_TAB_PARAM)) }} replace />;
};
