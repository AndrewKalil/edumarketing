import type { ActivityFilters as ActivityFiltersValue, ActivityPerson } from "~services";

export interface ActivityFiltersProps {
  filters: ActivityFiltersValue;
  people: ActivityPerson[];
  isFiltered: boolean;
  onParamChange: (options: { key: string; value: string | null }) => void;
  onClear: () => void;
}

// The part of the shared Select / DatePicker change event this screen reads.
export interface ActivityFilterChangeEvent<TValue> {
  target: { value: TValue };
}
