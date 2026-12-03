import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";

import { useCurrentSchool } from "~hooks";
import { useOverlayRows } from "~providers";
import { SCHOOL_BRANDING_QUERY_KEYS, SCHOOL_BRANDING_TABLE, getSchoolBrandColours } from "~services";
import type { SchoolBrandColours } from "~services";

// The school's brand colours as the admin sees them: live row plus my draft.
export const useBrandColourSettings = () => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";

  const { data: liveBranding, isLoading } = useQuery({
    queryKey: SCHOOL_BRANDING_QUERY_KEYS.bySchool(schoolId),
    queryFn: () => getSchoolBrandColours(schoolId),
    enabled: schoolId !== "",
    refetchOnWindowFocus: false,
  });

  const liveRows = useMemo(() => (liveBranding ? [liveBranding] : []), [liveBranding]);
  const rows = useOverlayRows<SchoolBrandColours>({ liveRows, tableName: SCHOOL_BRANDING_TABLE, keyField: "schoolId" });

  return { isBrandingLoading: isLoading, branding: rows[0]?.row ?? null };
};
