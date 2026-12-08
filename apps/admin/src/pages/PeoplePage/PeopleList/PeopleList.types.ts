import type { Division, Person } from "~services";

import type { PersonFocusField } from "../PeoplePage.constants";
import type { PersonEntry } from "../PeoplePage.types";

export interface PersonListItem extends PersonEntry {
  id: string;
}

export interface PeopleListProps {
  entries: PersonEntry[];
  // Every active person, to spot a second principal.
  allPeople: Person[];
  divisions: Division[];
  isReorderDisabled: boolean;
  onReorder: (people: Person[]) => void;
  onOpen: (personId: string, focus?: PersonFocusField) => void;
  onArchive: (personId: string) => void;
  onRestore: (personId: string) => void;
}
