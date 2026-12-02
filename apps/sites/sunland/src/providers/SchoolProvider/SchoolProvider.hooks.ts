import { useContext } from "react";

import type { School } from "~services";

import { MISSING_PROVIDER_ERROR, SchoolContext } from "./SchoolProvider.constants";

export const useSchool = (): School => {
  const school = useContext(SchoolContext);
  if (!school) throw new Error(MISSING_PROVIDER_ERROR);
  return school;
};
