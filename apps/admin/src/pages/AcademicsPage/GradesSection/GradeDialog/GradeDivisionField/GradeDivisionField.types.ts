import type { DivisionOption } from "~hooks";
import type { Grade } from "~services";

export interface GradeDivisionFieldProps {
  grade: Grade;
  grades: Grade[];
  divisionOptions: DivisionOption[];
}
