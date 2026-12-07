import { useCallback } from "react";
import { createChangeEvent } from "@kalortech/shared-logic";
import { append, without } from "ramda";

import type { SectionKey } from "~services";

import type { SectionsGridProps } from "./SectionsGrid.types";

export const useSectionsGrid = (props: SectionsGridProps) => {
  const { name, value, onChange } = props;

  const onToggleHandler = useCallback(
    (section: SectionKey) =>
      onChange(
        createChangeEvent({
          name,
          value: value.includes(section) ? without([section], value) : append(section, value),
        }),
      ),
    [name, onChange, value],
  );

  return { onToggleHandler };
};
