import { generatePath } from "@kalortech/shared-logic";
import { Navigate } from "react-router-dom";

import { AppRoute , SCHOOL_SLUG_PARAM } from "~constants";
import { useMembershipsQuery } from "~hooks";
import { useSession } from "~providers";
import {
  getRememberedSchool,
  LandingDestination,
  resolveLandingSchool,
} from "~utils";

// The "/" route: send the user to their school, or to the picker when it is ambiguous.
export const SchoolResolverRoute = () => {
  const { user } = useSession();
  const { schoolAccesses } = useMembershipsQuery();

  const landing = resolveLandingSchool({
    schoolAccesses,
    rememberedSchoolSlug: user ? getRememberedSchool(user.id) : null,
  });

  if (landing.destination === LandingDestination.School) {
    return (
      <Navigate
        to={generatePath(AppRoute.SchoolDashboard, {
          [SCHOOL_SLUG_PARAM]: landing.schoolSlug,
        })}
        replace
      />
    );
  }

  return <Navigate to={AppRoute.PickSchool} replace />;
};
