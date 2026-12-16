import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";

import {
  ANNOUNCEMENTS_QUERY_KEYS,
  ANNOUNCEMENTS_TABLE,
  DOCUMENTS_QUERY_KEYS,
  DOCUMENTS_TABLE,
  EVENTS_QUERY_KEYS,
  EVENTS_TABLE,
  HONOURS_QUERY_KEYS,
  HONOURS_TABLE,
  ADMISSIONS_QUERY_KEYS,
  PAYMENT_METHODS_TABLE,
  PEOPLE_QUERY_KEYS,
  PEOPLE_TABLE,
  SCHOOL_YEARS_QUERY_KEYS,
  SCHOOL_YEARS_TABLE,
  GALLERY_QUERY_KEYS,
  GALLERY_TABLE,
  getGalleryPhotos,
  TEAMS_QUERY_KEYS,
  TEAMS_TABLE,
  TERMS_QUERY_KEYS,
  TERMS_TABLE,
  getAnnouncements,
  getDocuments,
  getEvents,
  getHonours,
  getPaymentMethods,
  getPeople,
  getSchoolYears,
  getTeams,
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

  const { data: teams = [] } = useQuery({
    queryKey: TEAMS_QUERY_KEYS.list(schoolId),
    queryFn: () => getTeams(schoolId),
    enabled: isEnabled,
    refetchOnWindowFocus: false,
  });
  const { data: galleryPhotos = [] } = useQuery({
    queryKey: GALLERY_QUERY_KEYS.photos(schoolId),
    queryFn: () => getGalleryPhotos(schoolId),
    enabled: isEnabled,
    refetchOnWindowFocus: false,
  });
  const { data: honours = [] } = useQuery({
    queryKey: HONOURS_QUERY_KEYS.list(schoolId),
    queryFn: () => getHonours(schoolId),
    enabled: isEnabled,
    refetchOnWindowFocus: false,
  });
  const { data: paymentMethods = [] } = useQuery({
    queryKey: ADMISSIONS_QUERY_KEYS.paymentMethods(schoolId),
    queryFn: () => getPaymentMethods(schoolId),
    enabled: isEnabled,
    refetchOnWindowFocus: false,
  });

  const { data: schoolYears = [] } = useQuery({
    queryKey: SCHOOL_YEARS_QUERY_KEYS.list(schoolId),
    queryFn: () => getSchoolYears(schoolId),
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
    teams.forEach((team) => {
      names[`${TEAMS_TABLE}:${team.id}`] = team.name;
    });
    galleryPhotos.forEach((photo) => {
      if (photo.title) names[`${GALLERY_TABLE}:${photo.id}`] = photo.title;
    });
    honours.forEach((honour) => {
      names[`${HONOURS_TABLE}:${honour.id}`] = honour.title;
    });
    paymentMethods.forEach((method) => {
      names[`${PAYMENT_METHODS_TABLE}:${method.id}`] = method.title;
    });
    schoolYears.forEach((year) => {
      names[`${SCHOOL_YEARS_TABLE}:${year.id}`] = year.label;
    });
    return names;
  }, [announcements, documents, events, terms, people, teams, honours, galleryPhotos, paymentMethods, schoolYears]);
};
