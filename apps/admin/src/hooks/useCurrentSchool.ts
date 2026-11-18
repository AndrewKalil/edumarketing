import { useCallback } from "react";
import { generatePath } from "@kalortech/shared-logic";
import { useParams } from "react-router-dom";

import { AppRoute, SCHOOL_SLUG_PARAM } from "~constants";
import type { SchoolRoutePath } from "~constants";

import { useCurrentSchoolQuery } from "./useCurrentSchoolQuery";

// The school in the URL plus a helper that builds absolute links to its screens.
export const useCurrentSchool = () => {
  const params = useParams();
  const schoolSlug = params[SCHOOL_SLUG_PARAM] ?? "";
  const { data: school } = useCurrentSchoolQuery(schoolSlug);

  const getSchoolPath = useCallback(
    (path: SchoolRoutePath) => `${generatePath(AppRoute.School, { [SCHOOL_SLUG_PARAM]: schoolSlug })}/${path}`,
    [schoolSlug],
  );

  return { school, getSchoolPath };
};
