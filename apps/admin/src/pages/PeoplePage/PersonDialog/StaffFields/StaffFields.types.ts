import type { Person } from "~services";

export interface StaffFieldsProps {
  person: Person;
  // Every active person, to spot a second principal.
  people: Person[];
}
