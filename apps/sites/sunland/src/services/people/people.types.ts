import type { PersonCategory, PersonDivision, PersonGender, PersonRole } from "@edumarketing/domain";

import type { ImageFields } from "~types";

export interface Person extends ImageFields {
  id: string;
  category: PersonCategory;
  role: PersonRole;
  displayTitle: string | null;
  honorific: string | null;
  fullName: string;
  division: PersonDivision | null;
  gender: PersonGender;
  schoolYearLabel: string | null;
  sortOrder: number;
}
