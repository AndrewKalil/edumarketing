import type { SectionKey, TimetableSchedule, TimetableSlot } from "@edumarketing/domain";
import type { LucideIcon } from "lucide-react";

import type { AcademicsSection } from "~constants";

// A row created in my draft only carries the fields I set; the rest default as the database would.
export interface NormalizeTimetableScheduleInput extends Partial<TimetableSchedule> {
  id: string;
}

export interface NormalizeTimetableSlotInput extends Partial<TimetableSlot> {
  id: string;
}

export interface UseAcademicsTableOptions<TRow extends { id: string }> {
  tableName: string;
  schoolId: string;
  queryKey: string[];
  queryFn: () => Promise<TRow[]>;
  normalize: (row: TRow) => TRow;
  // Hides archived rows and puts the rest in website order. Defaults to leaving the rows as they are.
  prepare?: (rows: TRow[]) => TRow[];
}

export interface AcademicsSectionItem {
  section: AcademicsSection;
  label: string;
  icon: LucideIcon;
  // The permission that opens the section.
  sectionKey: SectionKey;
}

// The menu and the phone sheet draw the same list.
export interface AcademicsSectionListProps {
  items: AcademicsSectionItem[];
  activeSection: AcademicsSection | null;
}
