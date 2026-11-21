import { SchoolRoutePath } from "~constants";
import { useCurrentSchool } from "~hooks";

export const useUniformsStrip = () => {
  const { getSchoolPath } = useCurrentSchool();

  return {
    pageTextPath: getSchoolPath(SchoolRoutePath.PageText),
    documentsPath: getSchoolPath(SchoolRoutePath.Documents),
  };
};
