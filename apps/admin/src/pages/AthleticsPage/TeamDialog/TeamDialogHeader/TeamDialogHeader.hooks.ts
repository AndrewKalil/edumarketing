import { useCallback } from "react";

import type { TeamDialogHeaderProps } from "./TeamDialogHeader.types";

export const useTeamDialogHeader = (props: TeamDialogHeaderProps) => {
  const { entry, onRestore } = props;

  const onRestoreHandler = useCallback(() => onRestore(entry.id), [onRestore, entry.id]);

  return { onRestoreHandler };
};
