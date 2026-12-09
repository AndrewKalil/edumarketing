import type { MenuProps } from "antd";

import type { FilterOption } from "../../CoursesSection.types";

export interface FilterChipProps {
  // What the chip filters, shown while nothing is chosen, e.g. "Category".
  label: string;
  // The menu choice that clears the filter, e.g. "All categories".
  allLabel: string;
  options: FilterOption[];
  value: string | null;
  onChange: (value: string | null) => void;
}

export type FilterMenuClickHandler = NonNullable<MenuProps["onClick"]>;
