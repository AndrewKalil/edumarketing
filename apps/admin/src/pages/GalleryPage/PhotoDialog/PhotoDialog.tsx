import { useMemo } from "react";
import { Modal } from "antd";

import { DateField, DialogDoneFooter, SelectField, TextAreaField, TextField } from "~components";
import { GALLERY_TABLE, GalleryPhotoField } from "~services";

import { GALLERY_DIALOG_MAX_WIDTH, NO_VALUE_OPTION, PHOTO_DIALOG_COPY } from "../GalleryPage.constants";
import { toNullWhenEmpty } from "../GalleryPage.utils";
import { PhotoImageField } from "./PhotoImageField";
import type { PhotoDialogProps } from "./PhotoDialog.types";

// One photo, edited without leaving the page. Every field autosaves into my draft, so the only button is Done.
export const PhotoDialog = (props: PhotoDialogProps) => {
  const { entry, categories, years, onClose } = props;

  const categoryOptions = useMemo(
    () => [
      { value: NO_VALUE_OPTION, label: PHOTO_DIALOG_COPY.noCategory },
      ...categories.map((category) => ({ value: category.id, label: category.name })),
    ],
    [categories],
  );
  const yearOptions = useMemo(
    () => [
      { value: NO_VALUE_OPTION, label: PHOTO_DIALOG_COPY.everyYear },
      ...years.map((schoolYear) => ({ value: schoolYear.id, label: schoolYear.label })),
    ],
    [years],
  );

  return (
    <Modal
      open={entry !== null}
      destroyOnHidden
      width={GALLERY_DIALOG_MAX_WIDTH}
      className="gallery-dialog"
      title={PHOTO_DIALOG_COPY.title}
      onCancel={onClose}
      footer={<DialogDoneFooter onDone={onClose} />}
    >
      {entry && (
        <div key={entry.id} className="flex flex-col gap-5">
          <PhotoImageField mediaId={entry.imageMediaId} />
          <TextField
            label={PHOTO_DIALOG_COPY.titleLabel}
            tableName={GALLERY_TABLE}
            rowId={entry.id}
            field={GalleryPhotoField.Title}
            effectiveValue={entry.title}
          />
          <TextAreaField
            label={PHOTO_DIALOG_COPY.caption}
            tableName={GALLERY_TABLE}
            rowId={entry.id}
            field={GalleryPhotoField.Caption}
            effectiveValue={entry.caption}
            rows={3}
          />
          <SelectField<string>
            label={PHOTO_DIALOG_COPY.category}
            tableName={GALLERY_TABLE}
            rowId={entry.id}
            field={GalleryPhotoField.CategoryId}
            effectiveValue={entry.categoryId}
            options={categoryOptions}
            placeholder={PHOTO_DIALOG_COPY.noCategory}
            normalize={toNullWhenEmpty}
          />
          <SelectField<string>
            label={PHOTO_DIALOG_COPY.year}
            tableName={GALLERY_TABLE}
            rowId={entry.id}
            field={GalleryPhotoField.SchoolYearId}
            effectiveValue={entry.schoolYearId}
            options={yearOptions}
            placeholder={PHOTO_DIALOG_COPY.everyYear}
            normalize={toNullWhenEmpty}
          />
          <DateField
            label={PHOTO_DIALOG_COPY.takenOn}
            tableName={GALLERY_TABLE}
            rowId={entry.id}
            field={GalleryPhotoField.TakenOn}
            effectiveValue={entry.takenOn}
          />
        </div>
      )}
    </Modal>
  );
};
