import { useCallback } from "react";

import { useImageField } from "~components";
import { DIVISIONS_TABLE, DivisionField } from "~services";

import type { DivisionPreviewProps } from "./DivisionPreview.types";

// The photo override: empty means the About page uses the leader's photo.
export const useDivisionPreview = (props: DivisionPreviewProps) => {
  const { view } = props;
  const { mediaId, onChange } = useImageField({
    tableName: DIVISIONS_TABLE,
    rowId: view.division.id,
    field: DivisionField.ImageMediaId,
    effectiveValue: view.division.imageMediaId,
  });

  const onUseLeaderPhotoHandler = useCallback(() => onChange({ target: { value: null } }), [onChange]);

  return { mediaId, onChange, onUseLeaderPhotoHandler };
};
