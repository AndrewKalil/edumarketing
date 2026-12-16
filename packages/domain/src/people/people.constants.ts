import { PersonGender, PersonRole } from "../enums";
import type { TitleSet } from "./people.types";

// Role x gender wording. A Record, so adding a role is a compile error until its row exists.
export const PERSON_TITLE_TABLE: Record<PersonRole, TitleSet> = {
  [PersonRole.SeniorMaster]: { female: "Senior mistress", male: "Senior master", unspecified: "Senior teacher" },
  [PersonRole.HeadPrefect]: { female: "Head girl", male: "Head boy", unspecified: "Head prefect" },
  [PersonRole.DeputyHeadPrefect]: {
    female: "Deputy head girl",
    male: "Deputy head boy",
    unspecified: "Deputy head prefect",
  },
  [PersonRole.Prefect]: { female: "Prefect", male: "Prefect", unspecified: "Prefect" },
  [PersonRole.Principal]: { female: "Principal", male: "Principal", unspecified: "Principal" },
  [PersonRole.VicePrincipal]: { female: "Vice principal", male: "Vice principal", unspecified: "Vice principal" },
  [PersonRole.LeadTeacher]: { female: "Lead teacher", male: "Lead teacher", unspecified: "Lead teacher" },
  [PersonRole.Teacher]: { female: "Teacher", male: "Teacher", unspecified: "Teacher" },
  [PersonRole.Coach]: { female: "Coach", male: "Coach", unspecified: "Coach" },
  [PersonRole.Founder]: { female: "Founder", male: "Founder", unspecified: "Founder" },
  [PersonRole.Chairperson]: { female: "Chairwoman", male: "Chairman", unspecified: "Chairperson" },
  [PersonRole.SpiritualAdvisor]: {
    female: "Spiritual advisor",
    male: "Spiritual advisor",
    unspecified: "Spiritual advisor",
  },
  [PersonRole.OperationsManager]: {
    female: "Operations manager",
    male: "Operations manager",
    unspecified: "Operations manager",
  },
  [PersonRole.Office]: { female: "Office", male: "Office", unspecified: "Office" },
  [PersonRole.Other]: { female: "Staff", male: "Staff", unspecified: "Staff" },
};

export const STAFF_ROLES: readonly PersonRole[] = [
  PersonRole.Principal,
  PersonRole.VicePrincipal,
  PersonRole.SeniorMaster,
  PersonRole.LeadTeacher,
  PersonRole.Teacher,
  PersonRole.Coach,
  PersonRole.Office,
  PersonRole.Founder,
  PersonRole.Chairperson,
  PersonRole.SpiritualAdvisor,
  PersonRole.OperationsManager,
  PersonRole.Other,
];

// The founders and ministry team, in the order the About page lists them.
export const MINISTRY_ROLES: readonly PersonRole[] = [
  PersonRole.Founder,
  PersonRole.Chairperson,
  PersonRole.SpiritualAdvisor,
  PersonRole.OperationsManager,
];

// Mirrors the database check: students hold leadership roles only, staff never do.
export const STUDENT_ROLES: readonly PersonRole[] = [
  PersonRole.HeadPrefect,
  PersonRole.DeputyHeadPrefect,
  PersonRole.Prefect,
];

export const PERSON_GENDER_LABELS: Record<PersonGender, string> = {
  [PersonGender.Female]: "Female",
  [PersonGender.Male]: "Male",
  [PersonGender.Unspecified]: "Prefer not to say",
};

export const PERSON_HONORIFICS: readonly string[] = ["Ms.", "Mrs.", "Mr.", "Dr.", "Rev.", "Pastor", "Bishop", "Minister"];
