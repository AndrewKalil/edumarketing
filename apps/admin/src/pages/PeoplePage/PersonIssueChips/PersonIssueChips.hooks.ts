import { useCallback } from "react";
import type { MouseEvent } from "react";

import { PersonFocusField } from "../PeoplePage.constants";
import type { PersonIssueChipsProps } from "./PersonIssueChips.types";

export const usePersonIssueChips = (props: Pick<PersonIssueChipsProps, "onOpen">) => {
  const { onOpen } = props;

  // One handler for every chip: the focus field rides on the button, so no per-chip function is created.
  const onChipClickHandler = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      const focus = Object.values(PersonFocusField).find((field) => field === event.currentTarget.dataset.focus);
      if (focus) onOpen(focus);
    },
    [onOpen],
  );

  return { onChipClickHandler };
};
