import type { DivisionOption } from "~hooks";
import type { Person } from "~services";

export interface StaffFieldsProps {
  person: Person;
  // The division tree, children indented.
  divisionOptions: DivisionOption[];
  // Every active person, to spot a second principal.
  people: Person[];
}
