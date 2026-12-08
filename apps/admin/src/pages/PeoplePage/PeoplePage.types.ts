import type { Person } from "~services";

import type { PersonFocusField, PersonIssueKind, PersonStatus } from "./PeoplePage.constants";

export interface NormalizePersonInput extends Partial<Person> {
  id: string;
}

export interface PersonEntry {
  person: Person;
  status: PersonStatus;
}

export interface PersonIssue {
  kind: PersonIssueKind;
  label: string;
  focus: PersonFocusField;
}

export interface FilterPeopleOptions {
  isStaffTab: boolean;
  yearId: string;
  needsConsentOnly: boolean;
  // The chosen division and everything under it; null shows every division.
  divisionIds?: ReadonlySet<string> | null;
}

export interface GetPersonStatusOptions {
  isNew: boolean;
  hasPendingChanges: boolean;
  archivedAt: string | null;
}
