import { useCallback } from "react";

import { useImageField } from "~components";
import { DIVISIONS_TABLE, DivisionField } from "~services";

import type { DivisionPreviewProps } from "./DivisionPreview.types";

// The division's own photo, shown next to it on the Academics page.
export const useDivisionPreview = (props: DivisionPreviewProps) => {
  const { view } = props;
  const { mediaId, onChange } = useImageField({
    tableName: DIVISIONS_TABLE,
    rowId: view.division.id,
    field: DivisionField.ImageMediaId,
    effectiveValue: view.division.imageMediaId,
  });

  const onRemovePhotoHandler = useCallback(() => onChange({ target: { value: null } }), [onChange]);

  return { mediaId, onChange, onRemovePhotoHandler };
};
