import type { HonourEntry } from "../AthleticsPage.types";

export interface HonourRowProps {
  honour: HonourEntry;
  onArchive: (honourId: string) => void;
}
