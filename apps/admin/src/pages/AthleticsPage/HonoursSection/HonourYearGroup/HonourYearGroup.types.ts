import type { HonourEntry } from "../HonoursSection.types";

export interface HonourYearGroupProps {
  yearLabel: string;
  entries: HonourEntry[];
  isReadOnly: boolean;
  isDragDisabled: boolean;
  isArchivedView: boolean;
  onOpen: (honourId: string) => void;
  onArchive: (honourId: string) => void;
  onRestore: (honourId: string) => void;
  onReorder: (yearLabel: string, entries: HonourEntry[]) => void;
}
