import { useCallback } from "react";

import { AutosaveMode, useAutosaveField, useCurrentSchool, useImageUpload } from "~hooks";

import type { UseImageFieldOptions } from "./ImageField.types";

// Upload state machine plus the autosaved link between the owning row and the media row.
export const useImageField = (options: UseImageFieldOptions) => {
  const { tableName, rowId, field, effectiveValue } = options;
  const { school } = useCurrentSchool();
  const { value: mediaId, onChange } = useAutosaveField<string | null>({
    tableName,
    rowId,
    field,
    effectiveValue,
    mode: AutosaveMode.Change,
  });

  const onConfirmedHandler = useCallback(
    (confirmedMediaId: string) => onChange({ target: { value: confirmedMediaId } }),
    [onChange],
  );
  const onRemoveHandler = useCallback(() => onChange({ target: { value: null } }), [onChange]);

  const upload = useImageUpload({ schoolId: school?.id ?? "", onConfirmed: onConfirmedHandler });

  return { mediaId, upload, onRemoveHandler };
};
