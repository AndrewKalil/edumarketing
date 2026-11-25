import { useCallback } from "react";
import type { MouseEvent } from "react";

import { TeamFocusField } from "../AthleticsPage.constants";
import type { TeamIssueChipsProps } from "./TeamIssueChips.types";

export const useTeamIssueChips = (props: Pick<TeamIssueChipsProps, "onOpen">) => {
  const { onOpen } = props;

  // One handler for every chip: the focus field rides on the button, so no per-chip function is created.
  const onChipClickHandler = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      const focus = Object.values(TeamFocusField).find((field) => field === event.currentTarget.dataset.focus);
      if (focus) onOpen(focus);
    },
    [onOpen],
  );

  return { onChipClickHandler };
};
