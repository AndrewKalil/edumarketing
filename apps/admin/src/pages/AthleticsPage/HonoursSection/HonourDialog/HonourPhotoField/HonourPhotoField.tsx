import { ImageAspectRatio, ImageField, ImageInputVariant } from "~components";
import { HONOURS_TABLE, HonourField } from "~services";

import { HONOUR_DIALOG_COPY } from "../HonourDialog.constants";
import type { HonourPhotoFieldProps } from "./HonourPhotoField.types";

// A description (alt text) is required on upload: the website shows this photo as a highlight. Remove clears it.
export const HonourPhotoField = (props: HonourPhotoFieldProps) => {
  const { honour } = props;

  return (
    <ImageField
      label={HONOUR_DIALOG_COPY.photoLabel}
      tableName={HONOURS_TABLE}
      rowId={honour.id}
      field={HonourField.ImageMediaId}
      inputId={`honour-${honour.id}-photo`}
      effectiveValue={honour.imageMediaId}
      aspectRatio={ImageAspectRatio.Wide}
      variant={ImageInputVariant.Compact}
    />
  );
};
