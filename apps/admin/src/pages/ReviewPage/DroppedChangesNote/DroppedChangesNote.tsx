import { Alert } from "antd";

import { DROPPED_NOTE_COPY } from "./DroppedChangesNote.constants";
import { useDroppedChangesNote } from "./DroppedChangesNote.hooks";
import type { DroppedChangesNoteProps } from "./DroppedChangesNote.types";

// Shown once to the owner: edits the merge dropped because the same value had already been published.
export const DroppedChangesNote = (props: DroppedChangesNoteProps) => {
  const { count, onDismissHandler } = useDroppedChangesNote(props);

  if (count === 0) return null;

  return <Alert type="info" showIcon closable title={DROPPED_NOTE_COPY.message(count)} onClose={onDismissHandler} />;
};
