import { useCallback } from "react";

import type { HonourRowProps } from "./HonourRow.types";

export const useHonourRow = (props: HonourRowProps) => {
  const { entry, onOpen, onArchive, onRestore } = props;
  const honourId = entry.id;

  const onOpenHandler = useCallback(() => onOpen(honourId), [onOpen, honourId]);
  const onArchiveHandler = useCallback(() => onArchive(honourId), [onArchive, honourId]);
  const onRestoreHandler = useCallback(() => onRestore(honourId), [onRestore, honourId]);

  return { onOpenHandler, onArchiveHandler, onRestoreHandler };
};
