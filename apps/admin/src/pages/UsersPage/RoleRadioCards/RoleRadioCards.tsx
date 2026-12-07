import { Radio } from "antd";

import { ROLE_DESCRIPTIONS, ROLE_LABELS, ROLES_IN_ORDER } from "~services";

import { RoleRadioCard } from "./RoleRadioCard";
import { useRoleRadioCards } from "./RoleRadioCards.hooks";
import type { RoleRadioCardsProps } from "./RoleRadioCards.types";

// Roles as selectable cards with a one-line description each.
export const RoleRadioCards = (props: RoleRadioCardsProps) => {
  const { name, value, isDisabled, disabledReason } = props;
  const { onSelectHandler } = useRoleRadioCards(props);

  return (
    <div className="flex flex-col gap-2">
      <Radio.Group name={name} value={value} disabled={isDisabled} className="flex flex-col gap-2">
        {ROLES_IN_ORDER.map((role) => (
          <RoleRadioCard
            key={role}
            role={role}
            label={ROLE_LABELS[role]}
            description={ROLE_DESCRIPTIONS[role]}
            isSelected={value === role}
            isDisabled={isDisabled}
            onSelect={onSelectHandler}
          />
        ))}
      </Radio.Group>
      {disabledReason ? <p className="m-0 text-sm text-[color:var(--color-muted)]">{disabledReason}</p> : null}
    </div>
  );
};
