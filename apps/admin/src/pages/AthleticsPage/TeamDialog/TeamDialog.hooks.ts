import { useCallback } from "react";

import { getTeamFocusId } from "../AthleticsPage.utils";
import { TEAM_DIALOG_FOCUSABLE_SELECTOR } from "./TeamDialog.constants";
import type { TeamDialogProps } from "./TeamDialog.types";

export const useTeamDialog = (props: TeamDialogProps) => {
  const { entry, focus, onClose, onArchive, onDelete } = props;
  const teamId = entry?.id ?? "";

  // The chip or link that opened the modal names a field; focus it once the modal is on screen.
  const onAfterOpenChangeHandler = useCallback(
    (isOpen: boolean) => {
      if (!isOpen || focus === null) return;
      const target = document.getElementById(getTeamFocusId(teamId, focus));
      const focusable = target?.querySelector<HTMLElement>(TEAM_DIALOG_FOCUSABLE_SELECTOR);
      target?.scrollIntoView({ block: "center" });
      focusable?.focus();
    },
    [focus, teamId],
  );

  const onArchiveHandler = useCallback(() => onArchive(teamId), [onArchive, teamId]);

  const onDeleteHandler = useCallback(() => {
    onDelete(teamId);
    onClose();
  }, [onDelete, onClose, teamId]);

  return { teamId, onAfterOpenChangeHandler, onArchiveHandler, onDeleteHandler };
};
