import { Button, Dropdown } from "antd";
import cn from "classnames";
import { Check, ChevronDown } from "lucide-react";

import { COURSE_ICON_SIZE } from "../../CoursesSection.constants";
import { useFilterChip } from "./FilterChip.hooks";
import type { FilterChipProps } from "./FilterChip.types";

// An outlined chip that opens a menu of choices. With a value it is tinted, ticked and shows the choice.
export const FilterChip = (props: FilterChipProps) => {
  const { label } = props;
  const { items, selectedKeys, chipLabel, isSelected, onMenuClickHandler } = useFilterChip(props);

  return (
    <Dropdown trigger={["click"]} menu={{ items, selectable: true, selectedKeys, onClick: onMenuClickHandler }}>
      <Button
        aria-label={isSelected ? `${label}: ${chipLabel}` : label}
        className={cn(
          "!h-8 !rounded-lg !px-3 !text-sm",
          isSelected &&
            "!border-[color:var(--color-tint-1)] !bg-[color:var(--color-tint-1)] !text-[color:var(--color-primary)]",
        )}
        icon={isSelected ? <Check size={COURSE_ICON_SIZE} aria-hidden="true" /> : undefined}
      >
        <span className="max-w-40 truncate">{chipLabel}</span>
        <ChevronDown size={COURSE_ICON_SIZE} aria-hidden="true" />
      </Button>
    </Dropdown>
  );
};
