import type { PersonFocusField } from "../PeoplePage.constants";
import type { PersonEntry, PersonIssue } from "../PeoplePage.types";

export interface PersonRowProps {
  entry: PersonEntry;
  issues: PersonIssue[];
  divisionName: string | null;
  // "Leads High school"; null when the person leads no division.
  leadsLabel: string | null;
  onOpen: (personId: string, focus?: PersonFocusField) => void;
  onArchive: (personId: string) => void;
  onRestore: (personId: string) => void;
}
