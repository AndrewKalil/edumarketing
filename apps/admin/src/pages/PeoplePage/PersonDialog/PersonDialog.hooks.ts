import { useCallback } from "react";

import { getPersonInputId } from "../PeoplePage.utils";
import { PERSON_DIALOG_FOCUSABLE_SELECTOR } from "./PersonDialog.constants";
import type { PersonDialogProps } from "./PersonDialog.types";

export const usePersonDialog = (props: PersonDialogProps) => {
  const { entry, focus, onClose, onArchive, onDelete } = props;
  const personId = entry?.person.id ?? "";

  // The chip or link that opened the modal names a field; focus it once the modal is on screen.
  const onAfterOpenChangeHandler = useCallback(
    (isOpen: boolean) => {
      if (!isOpen || focus === null) return;
      const target = document.getElementById(getPersonInputId(personId, focus));
      const focusable = target?.matches(PERSON_DIALOG_FOCUSABLE_SELECTOR)
        ? target
        : target?.querySelector<HTMLElement>(PERSON_DIALOG_FOCUSABLE_SELECTOR);
      target?.scrollIntoView({ block: "center" });
      focusable?.focus();
    },
    [focus, personId],
  );

  const onArchiveHandler = useCallback(() => onArchive(personId), [onArchive, personId]);

  const onDeleteHandler = useCallback(() => {
    onDelete(personId);
    onClose();
  }, [onDelete, onClose, personId]);

  return { personId, onAfterOpenChangeHandler, onArchiveHandler, onDeleteHandler };
};
