import type { PersonCategory, PersonDivision, PersonGender, PersonRole } from "../enums";

export interface TitleSet {
  female: string;
  male: string;
  unspecified: string;
}

export interface PersonOption {
  value: string;
  label: string;
}

// What the label helpers read from a person row.
export interface PersonTitleSource {
  role: PersonRole;
  gender: PersonGender;
  displayTitle: string | null;
}

export interface PersonNameSource {
  honorific: string | null;
  fullName: string;
}

// What the duplicate-principal check reads from a person row.
export interface PersonPrincipalSource extends PersonNameSource {
  id: string;
  category: PersonCategory;
  role: PersonRole;
  sortOrder: number;
  archivedAt: string | null;
}

export interface PersonDivisionSource {
  division: PersonDivision | null;
}
