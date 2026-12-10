import type { Honour } from "~services";

// What a new honour needs before it is written to the draft.
export interface NewHonourValues {
  title: string;
  yearLabel: string;
}

export interface HonourDialogProps {
  // The honour being edited, or null while the dialog is closed or making a new one.
  entry: Honour | null;
  // Open for an honour that is not in the draft yet: it is created once it has a title and a year.
  isCreating: boolean;
  onCreate: (values: NewHonourValues) => void;
  // Every honour, archived included: the featured count and the years already in use come from them.
  honours: Honour[];
  isNewHonour: boolean;
  onClose: () => void;
  onArchive: (honourId: string) => void;
  onRestore: (honourId: string) => void;
  onDelete: (honourId: string) => void;
}
