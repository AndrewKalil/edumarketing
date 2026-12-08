import { Navigate, useLocation } from "react-router-dom";

import { AcademicsSection, SchoolRoutePath } from "~constants";

// People moved under Academics. Old links keep working, with their tab, year and open person.
export const PeopleRedirect = () => {
  const { search } = useLocation();

  return <Navigate to={`../${SchoolRoutePath.Academics}/${AcademicsSection.People}${search}`} replace />;
};
