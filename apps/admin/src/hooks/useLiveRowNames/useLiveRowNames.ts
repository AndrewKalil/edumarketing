import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";

import {
  ANNOUNCEMENTS_QUERY_KEYS,
  ANNOUNCEMENTS_TABLE,
  DOCUMENTS_QUERY_KEYS,
  DOCUMENTS_TABLE,
  EVENTS_QUERY_KEYS,
  EVENTS_TABLE,
  PEOPLE_QUERY_KEYS,
  PEOPLE_TABLE,
  TERMS_QUERY_KEYS,
  TERMS_TABLE,
  getAnnouncements,
  getDocuments,
  getEvents,
  getPeople,
  getTerms,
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

  const { data: events = [] } = useQuery({
    queryKey: EVENTS_QUERY_KEYS.list(schoolId),
    queryFn: () => getEvents(schoolId),
    enabled: isEnabled,
    refetchOnWindowFocus: false,
  });
  const { data: terms = [] } = useQuery({
    queryKey: TERMS_QUERY_KEYS.list(schoolId),
    queryFn: () => getTerms(schoolId),
    enabled: isEnabled,
    refetchOnWindowFocus: false,
  });

  const { data: people = [] } = useQuery({
    queryKey: PEOPLE_QUERY_KEYS.list(schoolId),
    queryFn: () => getPeople(schoolId),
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
    events.forEach((event) => {
      names[`${EVENTS_TABLE}:${event.id}`] = event.title;
    });
    terms.forEach((term) => {
      names[`${TERMS_TABLE}:${term.id}`] = term.name;
    });
    people.forEach((person) => {
      names[`${PEOPLE_TABLE}:${person.id}`] = person.fullName;
    });
    return names;
  }, [announcements, documents, events, terms, people]);
};
