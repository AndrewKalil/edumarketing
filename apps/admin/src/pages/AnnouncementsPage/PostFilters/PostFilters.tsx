import { PostFilterChip } from "./PostFilterChip";
import { POST_FILTERS_LABEL } from "./PostFilters.constants";
import type { PostFiltersProps } from "./PostFilters.types";

// Status chips: one is always chosen; All is the default.
export const PostFilters = (props: PostFiltersProps) => {
  const { options, value, onChange } = props;

  return (
    <div role="group" aria-label={POST_FILTERS_LABEL} className="flex flex-wrap items-center gap-2">
      {options.map((option) => (
        <PostFilterChip key={option.value} option={option} isSelected={option.value === value} onChange={onChange} />
      ))}
    </div>
  );
};
