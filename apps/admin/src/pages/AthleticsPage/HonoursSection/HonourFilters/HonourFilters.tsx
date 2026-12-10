import { FilterChip, SearchBar } from "~components";

import { HONOURS_COPY } from "../HonoursSection.constants";
import type { HonourFiltersProps } from "./HonourFilters.types";

// A search bar and the Status chip. They wrap on a phone, the search taking the full width.
export const HonourFilters = (props: HonourFiltersProps) => {
  const { search, statusFilter, statusOptions, onSearchChange, onStatusChange } = props;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <SearchBar
        className="w-full sm:w-auto sm:min-w-64 sm:flex-1"
        placeholder={HONOURS_COPY.searchPlaceholder}
        value={search}
        onChange={onSearchChange}
      />
      <FilterChip
        label={HONOURS_COPY.statusChip}
        allLabel={HONOURS_COPY.statusAll}
        options={statusOptions}
        value={statusFilter}
        onChange={onStatusChange}
      />
    </div>
  );
};
