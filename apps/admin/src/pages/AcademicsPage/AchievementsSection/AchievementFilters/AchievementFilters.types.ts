import type { ChangeEvent } from "react";

import type { FilterChipOption } from "~components";

export interface AchievementFiltersProps {
  search: string;
  statusFilter: string | null;
  statusOptions: FilterChipOption[];
  onSearchChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onStatusChange: (value: string | null) => void;
}
