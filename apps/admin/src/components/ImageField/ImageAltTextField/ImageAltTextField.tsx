import { TextField } from "../../fields";
import { IMAGE_PREVIEW_COPY, MEDIA_ALT_TEXT_FIELD } from "../ImagePreview/ImagePreview.constants";
import { useImagePreview } from "../ImagePreview/ImagePreview.hooks";
import type { ImageAltTextFieldProps } from "./ImageAltTextField.types";

// Edit the description of a saved photo (what screen readers read). Autosaves into the draft.
export const ImageAltTextField = (props: ImageAltTextFieldProps) => {
  const { mediaId, isReadOnly } = props;
  const { row } = useImagePreview(mediaId);

  if (row === null || row.isDecorative) return null;

  return (
    <TextField
      label={IMAGE_PREVIEW_COPY.altLabel}
      tableName="media"
      rowId={mediaId}
      field={MEDIA_ALT_TEXT_FIELD}
      effectiveValue={row.altText}
      isReadOnly={isReadOnly}
    />
  );
};
