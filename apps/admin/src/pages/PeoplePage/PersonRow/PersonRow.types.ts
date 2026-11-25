import type { PersonFocusField } from "../PeoplePage.constants";
import type { PersonEntry, PersonIssue } from "../PeoplePage.types";

export interface PersonRowProps {
  entry: PersonEntry;
  issues: PersonIssue[];
  onOpen: (personId: string, focus?: PersonFocusField) => void;
  onArchive: (personId: string) => void;
  onRestore: (personId: string) => void;
}
