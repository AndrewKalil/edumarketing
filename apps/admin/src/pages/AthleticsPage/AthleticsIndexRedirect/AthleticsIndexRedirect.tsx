import { Navigate, useLocation } from "react-router-dom";

import { AthleticsSection } from "~constants";

// /athletics opens on Teams. The query string goes along, so a link that opens a team still opens it.
export const AthleticsIndexRedirect = () => {
  const { search } = useLocation();

  return <Navigate to={{ pathname: AthleticsSection.Teams, search }} replace />;
};
