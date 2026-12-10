import type { Honour } from "~services";

export interface HonourDialogHeaderProps {
  // Null while a new honour is not in the draft yet.
  entry: Honour | null;
  isNewHonour: boolean;
  onArchive: () => void;
  onRestore: (honourId: string) => void;
  onDelete: () => void;
}
