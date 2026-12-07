import { useCallback } from "react";
import { Segmented } from "antd";

import { MessageFilter } from "~services";

import { MESSAGE_FILTER_LABELS, MESSAGES_PAGE_COPY } from "../MessagesPage.constants";
import type { MessagesFiltersProps } from "./MessagesFilters.types";

const FILTER_OPTIONS = Object.values(MessageFilter).map((filter) => ({
  value: filter,
  label: MESSAGE_FILTER_LABELS[filter],
}));

export const MessagesFilters = (props: MessagesFiltersProps) => {
  const { value, onChange } = props;

  const onChangeHandler = useCallback((next: MessageFilter) => onChange(next), [onChange]);

  return (
    <Segmented
      options={FILTER_OPTIONS}
      value={value}
      onChange={onChangeHandler}
      aria-label={MESSAGES_PAGE_COPY.filterLabel}
    />
  );
};
