import type { DocumentType } from "@edumarketing/domain";

import type { SchoolYear } from "~services";

export interface DocumentsFiltersProps {
  search: string;
  typeFilter: DocumentType | null;
  yearFilter: string;
  sort: string;
  showArchived: boolean;
  schoolYears: SchoolYear[];
  onSearchChange: (value: string) => void;
  onTypeChange: (value: string) => void;
  onYearChange: (value: string) => void;
  onSortChange: (value: string | number) => void;
  onShowArchivedChange: (isChecked: boolean) => void;
}
