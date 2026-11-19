import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";

import {
  ANNOUNCEMENTS_QUERY_KEYS,
  ANNOUNCEMENTS_TABLE,
  DOCUMENTS_QUERY_KEYS,
  DOCUMENTS_TABLE,
  getAnnouncements,
  getDocuments,
} from "~services";

import { useCurrentSchool } from "../useCurrentSchool";

// Names of rows as they are on the live site, keyed `${tableName}:${rowId}`. The review screen uses them to say
// "Announcement: Sports day" instead of just "Announcement". Each content ticket with named rows adds its table here.
export const useLiveRowNames = (): Record<string, string> => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";
  const isEnabled = schoolId !== "";

  const { data: announcements = [] } = useQuery({
    queryKey: ANNOUNCEMENTS_QUERY_KEYS.list(schoolId),
    queryFn: () => getAnnouncements(schoolId),
    enabled: isEnabled,
    refetchOnWindowFocus: false,
  });
  const { data: documents = [] } = useQuery({
    queryKey: DOCUMENTS_QUERY_KEYS.list(schoolId),
    queryFn: () => getDocuments(schoolId),
    enabled: isEnabled,
    refetchOnWindowFocus: false,
  });

  return useMemo(() => {
    const names: Record<string, string> = {};
    announcements.forEach((announcement) => {
      names[`${ANNOUNCEMENTS_TABLE}:${announcement.id}`] = announcement.title;
    });
    documents.forEach((document) => {
      names[`${DOCUMENTS_TABLE}:${document.id}`] = document.name;
    });
    return names;
  }, [announcements, documents]);
};
