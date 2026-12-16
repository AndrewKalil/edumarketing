import type { PersonCategory, PersonGender, PersonRole } from "@edumarketing/domain";

import type { ImageFields } from "~types";

// A course a visible teacher teaches; only courses visible on the site are returned.
export interface PublicPersonCourse {
  id: string;
  personId: string;
  courseId: string;
}

export interface Person extends ImageFields {
  id: string;
  category: PersonCategory;
  role: PersonRole;
  displayTitle: string | null;
  honorific: string | null;
  fullName: string;
  isPlural: boolean;
  gender: PersonGender;
  schoolYearLabel: string | null;
  // Markdown: a short bio that also says what the teacher teaches. Null when the school has not written one.
  bioMd: string | null;
  sortOrder: number;
}
