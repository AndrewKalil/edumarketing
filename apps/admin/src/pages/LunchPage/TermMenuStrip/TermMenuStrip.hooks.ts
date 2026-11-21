import { useMemo } from "react";
import { DocumentType } from "@edumarketing/domain";
import { useQuery } from "@tanstack/react-query";

import {
  useCurrentSchool,
  useDocumentModalParams,
  useDocumentOverlay,
  useDocumentUploadFlow,
  usePermissions,
} from "~hooks";
import { SCHOOL_YEARS_QUERY_KEYS, getSchoolYears } from "~services";
import { getCreatableDocumentTypes } from "~utils";

// The term lunch menu PDFs: documents of type lunch menu, uploaded from here and listed on the Documents page too.
export const useLunchTermMenu = () => {
  const { entries } = useDocumentOverlay();
  const { membership } = usePermissions();
  const { school } = useCurrentSchool();
  const { openEdit } = useDocumentModalParams();
  const uploadFlow = useDocumentUploadFlow();
  const schoolId = school?.id ?? "";

  const { data: schoolYears } = useQuery({
    queryKey: SCHOOL_YEARS_QUERY_KEYS.list(schoolId),
    queryFn: () => getSchoolYears(schoolId),
    enabled: schoolId !== "",
    refetchOnWindowFocus: false,
  });

  const termMenus = useMemo(
    () => entries.filter((entry) => entry.document.type === DocumentType.LunchMenu && entry.document.archivedAt === null),
    [entries],
  );
  const canUploadMenu = useMemo(() => getCreatableDocumentTypes(membership).includes(DocumentType.LunchMenu), [membership]);
  const currentYearId = (schoolYears ?? []).find((year) => year.isCurrent)?.id ?? "";

  return { termMenus, canUploadMenu, currentYearId, onOpenMenuHandler: openEdit, ...uploadFlow };
};
