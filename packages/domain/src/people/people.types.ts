import type { PersonCategory, PersonGender, PersonRole } from "../enums";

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
  isPlural?: boolean;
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

// A teacher teaches a course. A link, so a renamed, hidden or removed course stays correct.
export interface PersonCourse {
  id: string;
  schoolId: string;
  personId: string;
  courseId: string;
}

export interface PersonCourseSource {
  id: string;
  name: string;
  sortOrder: number;
}

export interface GetCoursesOfPersonOptions<TCourse extends PersonCourseSource> {
  personId: string;
  links: PersonCourse[];
  courses: TCourse[];
}
