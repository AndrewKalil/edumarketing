import { Navigate, useLocation } from "react-router-dom";

import { AdmissionsSection } from "~constants";

// /admissions opens on How to apply. The query string goes along, so any link into the page still lands.
export const AdmissionsIndexRedirect = () => {
  const { search } = useLocation();

  return <Navigate to={{ pathname: AdmissionsSection.Apply, search }} replace />;
};
