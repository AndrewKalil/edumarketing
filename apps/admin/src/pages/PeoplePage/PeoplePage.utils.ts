import { PersonCategory, PersonDivision, PersonGender, PersonRole, getDuplicatePrincipal } from "@edumarketing/domain";

import type { Division, Person } from "~services";

import {
  PEOPLE_INITIALS_LIMIT,
  PEOPLE_PAGE_COPY,
  PERSON_ISSUE_COPY,
  PERSON_ISSUE_FOCUS,
  PersonIssueKind,
  PersonStatus,
} from "./PeoplePage.constants";
import type {
  FilterPeopleOptions,
  GetPersonStatusOptions,
  NormalizePersonInput,
  PersonEntry,
  PersonIssue,
} from "./PeoplePage.types";

// A row created in my draft only carries the fields I set. Fill the rest with what the database would default.
export const normalizePerson = (row: NormalizePersonInput): Person => ({
  id: row.id,
  schoolId: row.schoolId ?? "",
  category: row.category ?? PersonCategory.Staff,
  role: row.role ?? PersonRole.Teacher,
  displayTitle: row.displayTitle ?? null,
  honorific: row.honorific ?? null,
  fullName: row.fullName ?? "",
  division: row.division ?? PersonDivision.WholeSchool,
  divisionId: row.divisionId ?? null,
  gender: row.gender ?? PersonGender.Unspecified,
  imageMediaId: row.imageMediaId ?? null,
  schoolYearId: row.schoolYearId ?? null,
  consentRecordedAt: row.consentRecordedAt ?? null,
  consentRecordedBy: row.consentRecordedBy ?? null,
  consentNote: row.consentNote ?? null,
  showOnSite: row.showOnSite ?? true,
  sortOrder: row.sortOrder ?? 0,
  archivedAt: row.archivedAt ?? null,
});

export const getPersonStatus = (options: GetPersonStatusOptions): PersonStatus => {
  const { isNew, hasPendingChanges, archivedAt } = options;
  if (archivedAt !== null) return PersonStatus.Archived;
  if (isNew) return PersonStatus.Draft;
  return hasPendingChanges ? PersonStatus.Changed : PersonStatus.Published;
};

export const bySortOrder = (first: Person, second: Person): number => first.sortOrder - second.sortOrder;

// Unique per person, so the labels of one modal never point at another person's input.
export const getPersonInputId = (personId: string, field: string): string => `person-${personId}-${field}`;

export const getInitials = (name: string): string =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, PEOPLE_INITIALS_LIMIT)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");

export const isStudent = (person: Person): boolean => person.category === PersonCategory.Student;

// Students without recorded consent cannot be published.
export const needsConsent = (person: Person): boolean =>
  isStudent(person) && person.consentRecordedAt === null && person.archivedAt === null;

// What stops a person from looking right on the website, in the order staff should fix it.
export const getPersonIssues = (person: Person, people: Person[]): PersonIssue[] => {
  const isSecondPrincipal =
    !isStudent(person) && person.role === PersonRole.Principal && getDuplicatePrincipal(people, person.id) !== null;
  const issueKinds: PersonIssueKind[] = [
    ...(needsConsent(person) ? [PersonIssueKind.NeedsConsent] : []),
    ...(person.imageMediaId === null ? [PersonIssueKind.NoPhoto] : []),
    ...(!isStudent(person) && !person.showOnSite ? [PersonIssueKind.HiddenOnSite] : []),
    ...(isSecondPrincipal ? [PersonIssueKind.AlsoPrincipal] : []),
  ];
  return issueKinds.map((kind) => ({ kind, label: PERSON_ISSUE_COPY[kind], focus: PERSON_ISSUE_FOCUS[kind] }));
};

// "Leads High school" or "Leads 3 divisions"; null when the person leads none.
export const getLeadsLabel = (personId: string, divisions: Division[]): string | null => {
  const led = divisions.filter((division) => division.leaderPersonId === personId);
  if (led.length === 0) return null;
  return led.length === 1 ? PEOPLE_PAGE_COPY.leadsOne(led[0].name) : PEOPLE_PAGE_COPY.leadsMany(led.length);
};

export const filterPeople = (entries: PersonEntry[], options: FilterPeopleOptions): PersonEntry[] => {
  const { isStaffTab, yearId, needsConsentOnly, divisionIds = null } = options;
  return entries.filter((entry) => {
    const { person } = entry;
    if (person.archivedAt !== null) return false;
    if (divisionIds !== null && (person.divisionId === null || !divisionIds.has(person.divisionId))) return false;
    if (isStaffTab) return !isStudent(person);
    if (!isStudent(person) || person.schoolYearId !== yearId) return false;
    return !needsConsentOnly || needsConsent(person);
  });
};
