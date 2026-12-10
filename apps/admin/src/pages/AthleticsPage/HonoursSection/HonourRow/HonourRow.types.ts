import type { HonourEntry } from "../HonoursSection.types";

export interface HonourRowProps {
  entry: HonourEntry;
  isReadOnly: boolean;
  isArchivedView: boolean;
  // Hides the row's tools until it is hovered or focused; supplied by the year group's styles.
  toolClassName: string;
  onOpen: (honourId: string) => void;
  onArchive: (honourId: string) => void;
  onRestore: (honourId: string) => void;
}
