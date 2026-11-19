import { FormControlLabel, Input } from "@kalortech/shared-components";
import { Modal } from "antd";

import { DRAFT_NOTE_MAX_LENGTH } from "~constants";

import { NOTE_MODAL_COPY } from "./NoteModal.constants";
import { useNoteModal } from "./NoteModal.hooks";
import type { NoteModalProps } from "./NoteModal.types";

// A confirm dialog with a free-text note, used by Submit (optional note) and Send back (required note).
export const NoteModal = (props: NoteModalProps) => {
  const { isOpen, title, description, label, confirmLabel, isNoteRequired, isPending, onCancel } = props;
  const { note, isConfirmDisabled, onChangeHandler, onOkHandler } = useNoteModal(props);

  return (
    <Modal
      open={isOpen}
      title={title}
      okText={confirmLabel}
      cancelText={NOTE_MODAL_COPY.cancel}
      okButtonProps={{ disabled: isConfirmDisabled }}
      confirmLoading={isPending}
      onOk={onOkHandler}
      onCancel={onCancel}
      destroyOnHidden
    >
      <p>{description}</p>
      <FormControlLabel label={label} name="note" required={isNoteRequired}>
        <Input.TextArea
          id="note"
          name="note"
          value={note}
          rows={NOTE_MODAL_COPY.rows}
          maxLength={DRAFT_NOTE_MAX_LENGTH}
          onChange={onChangeHandler}
        />
      </FormControlLabel>
    </Modal>
  );
};
