import { useCallback, useEffect, useState } from "react";

import type { NoteChangeEvent, NoteModalProps } from "./NoteModal.types";

export const useNoteModal = (props: NoteModalProps) => {
  const { isOpen, isNoteRequired, onConfirm } = props;
  const [note, setNote] = useState("");

  // Each opening starts with an empty note.
  useEffect(() => {
    if (!isOpen) setNote("");
  }, [isOpen]);

  const onChangeHandler = useCallback((event: NoteChangeEvent) => setNote(event.target.value), []);
  const onOkHandler = useCallback(() => onConfirm(note.trim()), [onConfirm, note]);

  return {
    note,
    isConfirmDisabled: isNoteRequired && note.trim() === "",
    onChangeHandler,
    onOkHandler,
  };
};
