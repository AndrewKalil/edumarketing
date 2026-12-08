import { Navigate } from "react-router-dom";

import { useAcademicsSections } from "../hooks";

// Academics opens on its first section this person can use: Divisions, or People for a People-only editor.
export const AcademicsIndexRedirect = () => {
  const { items } = useAcademicsSections();
  const [firstItem] = items;

  return firstItem ? <Navigate to={firstItem.section} replace /> : null;
};
