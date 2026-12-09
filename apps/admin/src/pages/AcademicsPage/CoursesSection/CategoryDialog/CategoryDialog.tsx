import { FormControlLabel, Input } from "@kalortech/shared-components";
import { Modal } from "antd";

import { CATEGORY_DIALOG_COPY } from "../CoursesSection.constants";
import { useCategoryDialog } from "./CategoryDialog.hooks";
import type { CategoryDialogProps } from "./CategoryDialog.types";

// One field: the category's name. Confirming saves it into my draft.
export const CategoryDialog = (props: CategoryDialogProps) => {
  const { state, onCancel } = props;
  const { name, isNew, isConfirmDisabled, onChangeHandler, onOkHandler } = useCategoryDialog(props);

  return (
    <Modal
      open={state !== null}
      title={isNew ? CATEGORY_DIALOG_COPY.newTitle : CATEGORY_DIALOG_COPY.renameTitle}
      okText={isNew ? CATEGORY_DIALOG_COPY.newConfirm : CATEGORY_DIALOG_COPY.renameConfirm}
      cancelText={CATEGORY_DIALOG_COPY.cancel}
      okButtonProps={{ disabled: isConfirmDisabled }}
      onOk={onOkHandler}
      onCancel={onCancel}
      destroyOnHidden
    >
      <FormControlLabel label={CATEGORY_DIALOG_COPY.nameLabel} name={CATEGORY_DIALOG_COPY.nameField} required>
        <Input
          id={CATEGORY_DIALOG_COPY.nameField}
          name={CATEGORY_DIALOG_COPY.nameField}
          value={name}
          autoFocus
          placeholder={CATEGORY_DIALOG_COPY.namePlaceholder}
          onChange={onChangeHandler}
          onPressEnter={onOkHandler}
        />
      </FormControlLabel>
    </Modal>
  );
};
