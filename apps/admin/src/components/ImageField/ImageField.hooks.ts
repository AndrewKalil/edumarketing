import { AutosaveMode, useAutosaveField } from "~hooks";

import type { UseImageFieldOptions } from "./ImageField.types";

// The autosaved link between the owning row and the media row.
export const useImageField = (options: UseImageFieldOptions) => {
  const { tableName, rowId, field, effectiveValue } = options;
  const { value, onChange } = useAutosaveField<string | null>({
    tableName,
    rowId,
    field,
    effectiveValue,
    mode: AutosaveMode.Change,
  });

  return { mediaId: value, onChange };
};
