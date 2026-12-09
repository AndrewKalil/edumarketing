import type { MenuProps } from "antd";

export interface FilterChipOption {
  value: string;
  label: string;
}

export interface FilterChipProps {
  // What the chip filters, shown while nothing is chosen, e.g. "Category".
  label: string;
  // The menu choice that clears the filter, e.g. "All categories".
  allLabel: string;
  options: FilterChipOption[];
  // null while nothing is chosen.
  value: string | null;
  onChange: (value: string | null) => void;
}

export type FilterMenuClickHandler = NonNullable<MenuProps["onClick"]>;
