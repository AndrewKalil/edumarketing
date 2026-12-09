import { useCallback, useMemo } from "react";
import type { MenuProps } from "antd";

import { FILTER_ALL_KEY } from "../../CoursesSection.constants";
import type { FilterChipProps, FilterMenuClickHandler } from "./FilterChip.types";

export const useFilterChip = (props: FilterChipProps) => {
  const { label, allLabel, options, value, onChange } = props;

  const items = useMemo<MenuProps["items"]>(
    () => [
      { key: FILTER_ALL_KEY, label: allLabel },
      ...options.map((option) => ({ key: option.value, label: option.label })),
    ],
    [allLabel, options],
  );

  const onMenuClickHandler = useCallback<FilterMenuClickHandler>(
    (info) => onChange(info.key === FILTER_ALL_KEY ? null : info.key),
    [onChange],
  );

  const selected = options.find((option) => option.value === value) ?? null;

  return {
    items,
    selectedKeys: [selected?.value ?? FILTER_ALL_KEY],
    chipLabel: selected?.label ?? label,
    isSelected: selected !== null,
    onMenuClickHandler,
  };
};
