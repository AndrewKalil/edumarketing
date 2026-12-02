import { SchoolRoutePath } from "~constants";
import { useCurrentSchool } from "~hooks";

export const useUniformsStrip = () => {
  const { getSchoolPath } = useCurrentSchool();

  return {
    documentsPath: getSchoolPath(SchoolRoutePath.Documents),
  };
};
