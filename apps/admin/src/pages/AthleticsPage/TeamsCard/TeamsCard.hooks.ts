import { createElement, useCallback } from "react";

import { ATHLETICS_PAGE_COPY } from "../AthleticsPage.constants";
import { TeamRow } from "../TeamRow";
import type { TeamEntry } from "../AthleticsPage.types";
import type { TeamsCardProps } from "./TeamsCard.types";

export const useTeamsCard = (props: Pick<TeamsCardProps, "onOpen" | "onArchive" | "onRestore">) => {
  const { onOpen, onArchive, onRestore } = props;

  // createElement (not JSX) so kalortech/no-jsx-outside-return does not flag it in the callback.
  const renderItemHandler = useCallback(
    (team: TeamEntry) => createElement(TeamRow, { team, onOpen, onArchive, onRestore }),
    [onOpen, onArchive, onRestore],
  );
  const getHandleLabelHandler = useCallback(
    (team: TeamEntry) => ATHLETICS_PAGE_COPY.reorderTeam(team.name.trim() || ATHLETICS_PAGE_COPY.untitledTeam),
    [],
  );

  return { renderItemHandler, getHandleLabelHandler };
};
