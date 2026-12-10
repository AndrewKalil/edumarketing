import { DEFAULT_CATEGORY_COLOUR } from "@edumarketing/domain";
import { FormControlLabel, Input } from "@kalortech/shared-components";
import { Modal } from "antd";

import { IconField, SwatchField } from "~components";

import { CATEGORY_DIALOG_COPY } from "../CoursesSection.constants";
import { useCategoryDialog } from "./CategoryDialog.hooks";
import { CategoryPreview } from "./CategoryPreview";
import type { CategoryDialogProps } from "./CategoryDialog.types";

// The category's name, icon and colour, with a preview of its website tile. Confirming saves all three into my draft.
export const CategoryDialog = (props: CategoryDialogProps) => {
  const { state, onCancel } = props;
  const { values, isNew, isConfirmDisabled, onChangeHandler, onOkHandler } = useCategoryDialog(props);
  const { name, icon, colour } = values;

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
      <div className="flex flex-col gap-5">
        <FormControlLabel label={CATEGORY_DIALOG_COPY.nameLabel} name={CATEGORY_DIALOG_COPY.nameField} required>
          <Input
            id={CATEGORY_DIALOG_COPY.nameField}
            name="name"
            value={name}
            autoFocus
            placeholder={CATEGORY_DIALOG_COPY.namePlaceholder}
            onChange={onChangeHandler}
            onPressEnter={onOkHandler}
          />
        </FormControlLabel>
        <FormControlLabel label={CATEGORY_DIALOG_COPY.iconLabel} name={CATEGORY_DIALOG_COPY.iconField}>
          <IconField id={CATEGORY_DIALOG_COPY.iconField} name="icon" value={icon} onChange={onChangeHandler} />
        </FormControlLabel>
        <FormControlLabel label={CATEGORY_DIALOG_COPY.colourLabel} name={CATEGORY_DIALOG_COPY.colourField}>
          <SwatchField id={CATEGORY_DIALOG_COPY.colourField} name="colour" value={colour ?? DEFAULT_CATEGORY_COLOUR} onChange={onChangeHandler} />
        </FormControlLabel>
        <CategoryPreview name={name} icon={icon} colour={colour} />
      </div>
    </Modal>
  );
};
