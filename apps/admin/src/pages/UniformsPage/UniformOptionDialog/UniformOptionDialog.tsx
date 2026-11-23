import { Button, Modal } from "antd";

import { ImageAspectRatio, ImageField, ImageInputVariant, TextField } from "~components";
import { UNIFORM_OPTIONS_TABLE, UniformOptionField } from "~services";

import { UNIFORM_OPTION_DIALOG_COPY } from "../UniformsPage.constants";
import { getUniformInputId } from "../UniformsPage.utils";
import type { UniformOptionDialogProps } from "./UniformOptionDialog.types";

// Caption, photo and photo description of one option. Fields autosave, so the only button is Done.
export const UniformOptionDialog = (props: UniformOptionDialogProps) => {
  const { option, onClose } = props;

  return (
    <Modal
      open={option !== null}
      title={UNIFORM_OPTION_DIALOG_COPY.title}
      destroyOnHidden
      onCancel={onClose}
      footer={
        <Button type="primary" onClick={onClose}>
          {UNIFORM_OPTION_DIALOG_COPY.done}
        </Button>
      }
    >
      {option !== null && (
        <div className="flex flex-col gap-5">
          <TextField
            label={UNIFORM_OPTION_DIALOG_COPY.captionLabel}
            tableName={UNIFORM_OPTIONS_TABLE}
            rowId={option.id}
            field={UniformOptionField.Caption}
            inputId={getUniformInputId(option.id, UniformOptionField.Caption)}
            effectiveValue={option.caption}
            placeholder={UNIFORM_OPTION_DIALOG_COPY.captionPlaceholder}
            isRequired
          />
          <ImageField
            label={UNIFORM_OPTION_DIALOG_COPY.imageLabel}
            tableName={UNIFORM_OPTIONS_TABLE}
            rowId={option.id}
            field={UniformOptionField.ImageMediaId}
            effectiveValue={option.imageMediaId}
            aspectRatio={ImageAspectRatio.Poster}
            variant={ImageInputVariant.Compact}
          />
          <p className="m-0 -mt-3 text-xs text-[color:var(--color-muted)]">{UNIFORM_OPTION_DIALOG_COPY.descriptionHint}</p>
        </div>
      )}
    </Modal>
  );
};
