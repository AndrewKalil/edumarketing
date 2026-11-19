import { NoteModal } from "~components/NoteModal";

import { SEND_BACK_MODAL_COPY } from "./SendBackModal.constants";
import type { SendBackModalProps } from "./SendBackModal.types";

// Returns a submitted draft to its author; the note says what to change, so it is required.
export const SendBackModal = (props: SendBackModalProps) => {
  const { isOpen, ownerName, isPending, onConfirm, onCancel } = props;

  return (
    <NoteModal
      isOpen={isOpen}
      title={SEND_BACK_MODAL_COPY.title}
      description={`${ownerName ?? SEND_BACK_MODAL_COPY.someone} can edit the changes again and resubmit. Nothing goes live.`}
      label={SEND_BACK_MODAL_COPY.label}
      confirmLabel={SEND_BACK_MODAL_COPY.confirm}
      isNoteRequired
      isPending={isPending}
      onConfirm={onConfirm}
      onCancel={onCancel}
    />
  );
};
