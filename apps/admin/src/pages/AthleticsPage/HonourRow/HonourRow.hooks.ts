import { useCallback, useEffect, useRef } from "react";

import { HonourField } from "~services";

import { getHonourInputId } from "../AthleticsPage.utils";
import type { HonourRowProps } from "./HonourRow.types";

export const useHonourRow = (props: HonourRowProps) => {
  const { honour, onArchive } = props;
  // A row that starts empty was just added: put the cursor in its title once.
  const isJustAddedRef = useRef(honour.title === "");

  useEffect(() => {
    if (!isJustAddedRef.current) return;
    isJustAddedRef.current = false;
    document.getElementById(getHonourInputId(honour.id, HonourField.Title))?.focus();
  }, [honour.id]);

  const onArchiveHandler = useCallback(() => onArchive(honour.id), [onArchive, honour.id]);

  return { onArchiveHandler };
};
