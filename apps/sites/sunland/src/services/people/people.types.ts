import type { PersonCategory, PersonGender, PersonRole } from "@edumarketing/domain";

import type { ImageFields } from "~types";

export interface Person extends ImageFields {
  id: string;
  category: PersonCategory;
  role: PersonRole;
  displayTitle: string | null;
  honorific: string | null;
  fullName: string;
  gender: PersonGender;
  schoolYearLabel: string | null;
  // Markdown: a short bio that also says what the teacher teaches. Null when the school has not written one.
  bioMd: string | null;
  sortOrder: number;
}
