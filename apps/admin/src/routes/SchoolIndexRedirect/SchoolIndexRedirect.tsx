import { Navigate } from "react-router-dom";

import { useNavigation } from "~hooks";

// The school root: one assigned section lands on it, everyone else on the dashboard (design system §9.5).
export const SchoolIndexRedirect = () => {
  const { landingPath } = useNavigation();

  return <Navigate to={landingPath} replace />;
};
