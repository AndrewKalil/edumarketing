import { useCallback, useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { DRAFT_QUERY_KEYS, getDroppedChangeCount } from "~services";

import type { DroppedChangesNoteProps } from "./DroppedChangesNote.types";

export const useDroppedChangesNote = (props: DroppedChangesNoteProps) => {
  const { draftId } = props;
  const [isDismissed, setIsDismissed] = useState(false);
  const { data: count = 0 } = useQuery({
    queryKey: DRAFT_QUERY_KEYS.droppedCount(draftId),
    queryFn: () => getDroppedChangeCount(draftId),
    refetchOnWindowFocus: false,
  });

  const onDismissHandler = useCallback(() => setIsDismissed(true), []);

  return { count: isDismissed ? 0 : count, onDismissHandler };
};
