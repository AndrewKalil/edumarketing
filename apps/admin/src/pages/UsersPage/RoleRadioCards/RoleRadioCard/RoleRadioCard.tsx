import { useCallback } from "react";
import { Radio } from "antd";
import cn from "classnames";

import type { RoleRadioCardProps } from "./RoleRadioCard.types";

export const RoleRadioCard = (props: RoleRadioCardProps) => {
  const { role, label, description, isSelected, isDisabled, onSelect } = props;

  const onChangeHandler = useCallback(() => onSelect(role), [onSelect, role]);

  return (
    <label
      className={cn(
        "flex cursor-pointer items-start gap-3 rounded-lg border bg-[color:var(--color-white)] p-3",
        isSelected ? "border-[color:var(--color-primary)]" : "border-[color:var(--color-line)]",
        isDisabled && "cursor-not-allowed opacity-70",
      )}
    >
      <Radio value={role} checked={isSelected} disabled={isDisabled} onChange={onChangeHandler} />
      <span className="flex flex-col">
        <span className="text-sm font-semibold text-[color:var(--color-ink)]">{label}</span>
        <span className="text-sm text-[color:var(--color-muted)]">{description}</span>
      </span>
    </label>
  );
};
