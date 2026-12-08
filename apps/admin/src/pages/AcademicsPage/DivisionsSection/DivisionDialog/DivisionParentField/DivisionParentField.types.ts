import type { DivisionOption } from "~hooks";
import type { Division } from "~services";

export interface DivisionParentFieldProps {
  division: Division;
  divisions: Division[];
  divisionOptions: DivisionOption[];
}
