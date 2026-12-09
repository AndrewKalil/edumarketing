import { Button } from "antd";

import { FocusPointDialog, ImageAltTextField, SwitchField, useImagePreview } from "~components";
import { MEDIA_TABLE } from "~services";

import { PHOTO_DIALOG_COPY } from "../../GalleryPage.constants";
import type { PhotoImageFieldProps } from "./PhotoImageField.types";

// The picture of one photo with its description (or "decorative") and focus point. These edit the media row's draft.
export const PhotoImageField = (props: PhotoImageFieldProps) => {
  const { mediaId } = props;
  const { row, imageUrl, isFocusDialogOpen, onFocusOpenHandler, onFocusCloseHandler, onFocusConfirmHandler } =
    useImagePreview(mediaId);

  if (row === null || imageUrl === null) return null;

  return (
    <div className="flex flex-col gap-4">
      <img
        src={imageUrl}
        alt={row.isDecorative ? "" : (row.altText ?? "")}
        className="max-h-72 w-full rounded-lg object-cover"
        style={{ objectPosition: row.focalPoint ?? undefined }}
      />
      <ImageAltTextField mediaId={mediaId} />
      <SwitchField
        label={PHOTO_DIALOG_COPY.decorative}
        tableName={MEDIA_TABLE}
        rowId={mediaId}
        field="is_decorative"
        effectiveValue={row.isDecorative}
      />
      <div>
        <Button onClick={onFocusOpenHandler}>{PHOTO_DIALOG_COPY.setFocusPoint}</Button>
      </div>
      <FocusPointDialog
        isOpen={isFocusDialogOpen}
        imageUrl={imageUrl}
        focalPoint={row.focalPoint}
        onConfirm={onFocusConfirmHandler}
        onCancel={onFocusCloseHandler}
      />
    </div>
  );
};
