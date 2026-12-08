import type { DivisionOption } from "~hooks";
import type { Person, SchoolYear } from "~services";

export interface StudentFieldsProps {
  person: Person;
  // The division tree, children indented.
  divisionOptions: DivisionOption[];
  schoolYears: SchoolYear[];
}
