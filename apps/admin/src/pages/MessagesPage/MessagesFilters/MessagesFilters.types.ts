import type { MessageFilter } from "~services";

export interface MessagesFiltersProps {
  value: MessageFilter;
  onChange: (filter: MessageFilter) => void;
}
