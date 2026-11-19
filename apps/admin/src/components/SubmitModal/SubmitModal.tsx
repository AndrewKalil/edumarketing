import { NoteModal } from "~components/NoteModal";

import { SUBMIT_MODAL_COPY } from "./SubmitModal.constants";
import type { SubmitModalProps } from "./SubmitModal.types";

// Sends the whole draft for approval, with an optional note for the reviewing admin.
export const SubmitModal = (props: SubmitModalProps) => {
  const { isOpen, isPending, onConfirm, onCancel } = props;

  return (
    <NoteModal
      isOpen={isOpen}
      title={SUBMIT_MODAL_COPY.title}
      description={SUBMIT_MODAL_COPY.description}
      label={SUBMIT_MODAL_COPY.label}
      confirmLabel={SUBMIT_MODAL_COPY.confirm}
      isNoteRequired={false}
      isPending={isPending}
      onConfirm={onConfirm}
      onCancel={onCancel}
    />
  );
};
