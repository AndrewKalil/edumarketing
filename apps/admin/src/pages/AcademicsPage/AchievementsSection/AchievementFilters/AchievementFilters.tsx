import { FilterChip, SearchBar } from "~components";

import { ACHIEVEMENTS_COPY } from "../AchievementsSection.constants";
import type { AchievementFiltersProps } from "./AchievementFilters.types";

// A search bar and the Status chip. They wrap on a phone, the search taking the full width.
export const AchievementFilters = (props: AchievementFiltersProps) => {
  const { search, statusFilter, statusOptions, onSearchChange, onStatusChange } = props;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <SearchBar
        className="w-full sm:w-auto sm:min-w-64 sm:flex-1"
        placeholder={ACHIEVEMENTS_COPY.searchPlaceholder}
        value={search}
        onChange={onSearchChange}
      />
      <FilterChip
        label={ACHIEVEMENTS_COPY.statusChip}
        allLabel={ACHIEVEMENTS_COPY.statusAll}
        options={statusOptions}
        value={statusFilter}
        onChange={onStatusChange}
      />
    </div>
  );
};
