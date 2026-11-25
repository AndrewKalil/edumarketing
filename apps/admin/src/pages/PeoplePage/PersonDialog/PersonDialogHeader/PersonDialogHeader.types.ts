import type { PersonEntry } from "../../PeoplePage.types";

export interface PersonDialogHeaderProps {
  entry: PersonEntry;
  isNewPerson: boolean;
  onArchive: () => void;
  onRestore: (personId: string) => void;
  onDelete: () => void;
}
