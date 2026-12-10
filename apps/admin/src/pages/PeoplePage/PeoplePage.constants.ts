import { PersonRole } from "@edumarketing/domain";

import { AcademicsSection } from "~constants";

export enum PeopleTab {
  Staff = "staff",
  Students = "students",
}

export enum PersonStatus {
  Draft = "draft",
  Changed = "changed",
  Archived = "archived",
  Published = "published",
}

export enum PersonIssueKind {
  NoPhoto = "no-photo",
  HiddenOnSite = "hidden-on-site",
  NeedsConsent = "needs-consent",
  AlsoPrincipal = "also-principal",
}

// The field a chip or a Review link asks the modal to focus.
export enum PersonFocusField {
  Name = "name",
  Role = "role",
  Photo = "photo",
  Consent = "consent",
  Visibility = "visibility",
}

export const PEOPLE_PARAMS = {
  tab: "tab",
  year: "year",
  consent: "consent",
  division: "division",
  edit: "edit",
  focus: "focus",
};
export const PEOPLE_CONSENT_MISSING = "missing";

// Roles shown on the Teachers page, so the only ones that get an About field.
export const TEACHER_ROLES: PersonRole[] = [PersonRole.Teacher, PersonRole.LeadTeacher];
export const PERSON_BIO_ROWS = 5;

export const PEOPLE_ICON_SIZE = 20;
export const PEOPLE_SMALL_ICON_SIZE = 16;
export const PEOPLE_INITIALS_LIMIT = 2;
export const PEOPLE_META_SEPARATOR = ", ";
// From a People route (academics/people) to its sibling section.
export const DIVISIONS_LINK = `../${AcademicsSection.Divisions}`;

export const PEOPLE_PAGE_COPY = {
  title: "People",
  description: "Drag to change the order they appear on the website.",
  loading: "Loading people",
  tabsLabel: "People type",
  staffTab: "Staff",
  studentsTab: "Students",
  yearLabel: "School year",
  addStaff: "Add staff member",
  addStudent: "Add student leader",
  needsConsentFilter: "Needs consent",
  needConsentBadge: (count: number) => `${count} ${count === 1 ? "student needs" : "students need"} consent`,
  notShownOnWebsite: "Not shown on the website.",
  divisionFilterLabel: "Division",
  allDivisions: "All divisions",
  leadsOne: (name: string) => `Leads ${name}`,
  leadsMany: (count: number) => `Leads ${count} divisions`,
  reorderLabel: (name: string) => `Reorder ${name}`,
  untitledStaff: "New staff member",
  untitledStudent: "New student leader",
  archive: "Archive",
  restore: "Restore",
  editLabel: (name: string) => `Edit ${name}`,
};

export const PEOPLE_EMPTY_COPY = {
  staffTitle: "No staff on the website yet",
  staffHint: "Families see staff here once you add them.",
  addFirstStaff: "Add first staff member",
  studentsTitle: (yearLabel: string) => `No student leaders for ${yearLabel}`,
  studentsHint: "Student leaders need recorded parental consent before they can appear on the website.",
  addFirstStudent: "Add student leader",
  noConsentNeeded: "Every student leader has consent recorded.",
};

export const PERSON_ISSUE_COPY: Record<PersonIssueKind, string> = {
  [PersonIssueKind.NoPhoto]: "No photo",
  [PersonIssueKind.HiddenOnSite]: "Hidden on website",
  [PersonIssueKind.NeedsConsent]: "Needs consent",
  [PersonIssueKind.AlsoPrincipal]: "Also marked principal",
};

export const PERSON_ISSUE_FOCUS: Record<PersonIssueKind, PersonFocusField> = {
  [PersonIssueKind.NoPhoto]: PersonFocusField.Photo,
  [PersonIssueKind.HiddenOnSite]: PersonFocusField.Visibility,
  [PersonIssueKind.NeedsConsent]: PersonFocusField.Consent,
  [PersonIssueKind.AlsoPrincipal]: PersonFocusField.Role,
};

export const PERSON_STATUS_BADGES: Record<PersonStatus, { label: string; color: string | null }> = {
  [PersonStatus.Draft]: { label: "Draft", color: "default" },
  [PersonStatus.Changed]: { label: "Changed", color: "gold" },
  [PersonStatus.Archived]: { label: "Archived", color: "default" },
  [PersonStatus.Published]: { label: "Published", color: null },
};
