import type { HonourEntry } from "../AthleticsPage.types";

export interface HonourYearGroupProps {
  yearLabel: string;
  honours: HonourEntry[];
  onReorder: (yearLabel: string, honours: HonourEntry[]) => void;
  onArchive: (honourId: string) => void;
}
