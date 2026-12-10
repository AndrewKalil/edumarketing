import { useCallback } from "react";

import type { HonourDialogHeaderProps } from "./HonourDialogHeader.types";

export const useHonourDialogHeader = (props: HonourDialogHeaderProps) => {
  const { entry, onRestore } = props;

  const entryId = entry?.id ?? "";
  const onRestoreHandler = useCallback(() => onRestore(entryId), [onRestore, entryId]);

  return { onRestoreHandler };
};
