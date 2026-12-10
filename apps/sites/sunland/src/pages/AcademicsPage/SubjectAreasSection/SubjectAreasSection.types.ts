import type { Band } from "~utils";

import type { SubjectArea } from "../AcademicsPage.types";

export interface SubjectAreasSectionProps {
  subjectAreas: SubjectArea[];
  band: Band;
}
