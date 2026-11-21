import { useCallback } from "react";
import type { ChangeEvent } from "react";

import type { DocumentsFiltersProps } from "./DocumentsFilters.types";

export const useDocumentsFilters = (options: DocumentsFiltersProps) => {
  const { onSearchChange } = options;

  const onSearchChangeHandler = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => onSearchChange(event.target.value),
    [onSearchChange],
  );

  return { onSearchChangeHandler };
};
