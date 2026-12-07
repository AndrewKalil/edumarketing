import { useCallback, useState } from "react";
import { useParams } from "react-router-dom";

import { SCHOOL_SLUG_PARAM } from "~constants";
import { useMembershipsQuery, useSchoolLogoUrl } from "~hooks";

export const useSidebarHeader = () => {
  const params = useParams();
  const { schoolAccesses } = useMembershipsQuery();

  const school = schoolAccesses.find((access) => access.school.slug === params[SCHOOL_SLUG_PARAM])?.school;
  const shortName = school?.shortName ?? "";

  const schoolLogoUrl = useSchoolLogoUrl();
  // A logo that cannot be loaded gives way to the initial; a different logo gets its own try.
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const onLogoErrorHandler = useCallback(() => setFailedUrl(schoolLogoUrl), [schoolLogoUrl]);
  const logoUrl = schoolLogoUrl === failedUrl ? null : schoolLogoUrl;

  return { shortName, crestInitial: shortName.charAt(0).toUpperCase(), logoUrl, onLogoErrorHandler };
};
