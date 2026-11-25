import type { Person, SchoolYear } from "~services";

import type { PersonFocusField } from "../PeoplePage.constants";
import type { PersonEntry } from "../PeoplePage.types";

export interface PersonDialogProps {
  // The person to edit; null keeps the modal closed.
  entry: PersonEntry | null;
  // Every active person, to spot a second principal.
  people: Person[];
  schoolYears: SchoolYear[];
  // A person made in this draft can be deleted; a live one can only be archived.
  isNewPerson: boolean;
  focus: PersonFocusField | null;
  onClose: () => void;
  onArchive: (personId: string) => void;
  onRestore: (personId: string) => void;
  onDelete: (personId: string) => void;
}
