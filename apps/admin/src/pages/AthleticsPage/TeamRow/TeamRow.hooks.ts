import { useCallback, useMemo } from "react";

import { ATHLETICS_PAGE_COPY, AthleticsStatus } from "../AthleticsPage.constants";
import type { TeamFocusField } from "../AthleticsPage.constants";
import type { TeamRowProps } from "./TeamRow.types";

export const useTeamRow = (props: TeamRowProps) => {
  const { team, onOpen, onArchive, onRestore } = props;

  const displayName = team.name.trim() || ATHLETICS_PAGE_COPY.untitledTeam;
  const isPlaceholder = team.name.trim() === "";
  // Groups and coach read as one quiet line, the way the website puts them under the team name.
  const meta = useMemo(
    () => [team.groupsText?.trim(), team.coachDisplayName ? `Coach ${team.coachDisplayName}` : null].filter(Boolean).join(" · "),
    [team.groupsText, team.coachDisplayName],
  );

  const onOpenHandler = useCallback(() => onOpen(team.id), [onOpen, team.id]);
  const onOpenIssueHandler = useCallback((focus: TeamFocusField) => onOpen(team.id, focus), [onOpen, team.id]);
  const onArchiveHandler = useCallback(() => onArchive(team.id), [onArchive, team.id]);
  const onRestoreHandler = useCallback(() => onRestore(team.id), [onRestore, team.id]);

  return {
    displayName,
    isPlaceholder,
    meta,
    isArchived: team.status === AthleticsStatus.Archived,
    onOpenHandler,
    onOpenIssueHandler,
    onArchiveHandler,
    onRestoreHandler,
  };
};
