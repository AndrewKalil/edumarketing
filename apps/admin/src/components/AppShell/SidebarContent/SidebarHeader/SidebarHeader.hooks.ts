import { useParams } from "react-router-dom";

import { SCHOOL_SLUG_PARAM } from "~constants";
import { useMembershipsQuery } from "~hooks";

export const useSidebarHeader = () => {
  const params = useParams();
  const { schoolAccesses } = useMembershipsQuery();

  const school = schoolAccesses.find((access) => access.school.slug === params[SCHOOL_SLUG_PARAM])?.school;
  const shortName = school?.shortName ?? "";

  return { shortName, crestInitial: shortName.charAt(0).toUpperCase() };
};
