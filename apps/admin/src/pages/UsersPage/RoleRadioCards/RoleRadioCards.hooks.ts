import { useCallback } from "react";
import { createChangeEvent } from "@kalortech/shared-logic";

import type { MemberRole } from "~services";

import type { RoleRadioCardsProps } from "./RoleRadioCards.types";

export const useRoleRadioCards = (props: RoleRadioCardsProps) => {
  const { name, onChange } = props;

  // Each card calls this with its own role; the form still receives a ChangeEvent like every other field.
  const onSelectHandler = useCallback(
    (role: MemberRole) => onChange(createChangeEvent({ name, value: role })),
    [name, onChange],
  );

  return { onSelectHandler };
};
