import type { HonourYearGroup } from "@edumarketing/domain";

import type { HonourEntry } from "../AthleticsPage.types";

export interface HonoursCardProps {
  groups: HonourYearGroup<HonourEntry>[];
  onAdd: () => void;
  onReorder: (yearLabel: string, honours: HonourEntry[]) => void;
  onArchive: (honourId: string) => void;
}
