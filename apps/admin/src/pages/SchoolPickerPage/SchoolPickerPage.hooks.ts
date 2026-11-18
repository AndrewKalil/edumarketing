import { useCallback } from "react";
import { generatePath } from "@kalortech/shared-logic";
import { useNavigate } from "react-router-dom";

import { AppRoute, SCHOOL_SLUG_PARAM } from "~constants";
import { useMembershipsQuery } from "~hooks";
import { useSession } from "~providers";
import { getRememberedSchool } from "~utils";

export const useSchoolPickerPage = () => {
  const navigate = useNavigate();
  const { user, onSignOutHandler } = useSession();
  const { schoolAccesses } = useMembershipsQuery();

  const rememberedSchoolSlug = user ? getRememberedSchool(user.id) : null;

  const onSelectSchoolHandler = useCallback(
    (schoolSlug: string) => {
      navigate(generatePath(AppRoute.SchoolDashboard, { [SCHOOL_SLUG_PARAM]: schoolSlug }));
    },
    [navigate],
  );

  return {
    schoolAccesses,
    rememberedSchoolSlug,
    onSelectSchoolHandler,
    onSignOutHandler,
  };
};
