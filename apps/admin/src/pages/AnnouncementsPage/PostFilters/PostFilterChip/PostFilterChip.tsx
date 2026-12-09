import { useCallback } from "react";
import { Button } from "antd";
import cn from "classnames";

import type { PostFilterChipProps } from "../PostFilters.types";

export const PostFilterChip = (props: PostFilterChipProps) => {
  const { option, isSelected, onChange } = props;
  const { value, label } = option;

  const onClickHandler = useCallback(() => onChange(value), [onChange, value]);

  return (
    <Button
      aria-pressed={isSelected}
      className={cn(
        "!h-8 !rounded-lg !px-3 !text-sm",
        isSelected &&
          "!border-[color:var(--color-tint-1)] !bg-[color:var(--color-tint-1)] !text-[color:var(--color-primary)]",
      )}
      onClick={onClickHandler}
    >
      {label}
    </Button>
  );
};
