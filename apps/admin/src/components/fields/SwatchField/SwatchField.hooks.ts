import { useCallback, useRef } from "react";
import { resolveCategoryColour } from "@edumarketing/domain";
import { createChangeEvent } from "@kalortech/shared-logic";
import type { KeyboardEvent, MouseEvent } from "react";

import { SWATCH_FIELD_COLOURS } from "./SwatchField.constants";
import type { SwatchFieldProps } from "./SwatchField.types";

export const useSwatchField = (props: SwatchFieldProps) => {
  const { name, value, onChange } = props;
  const groupRef = useRef<HTMLDivElement>(null);
  // A radio group has one tab stop: the selected swatch, or the first when nothing is chosen.
  const selectedColour = value === null ? null : resolveCategoryColour(value);
  const tabStopColour = selectedColour ?? SWATCH_FIELD_COLOURS[0];

  const onSwatchClickHandler = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => onChange(createChangeEvent({ name, value: event.currentTarget.value })),
    [name, onChange],
  );

  const onGroupKeyDownHandler = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      const direction = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 0;
      if (direction === 0) {
        return;
      }
      event.preventDefault();
      const swatches = Array.from(groupRef.current?.querySelectorAll<HTMLButtonElement>("button") ?? []);
      const current = swatches.indexOf(document.activeElement as HTMLButtonElement);
      const next = swatches[(current + direction + swatches.length) % swatches.length];
      next?.focus();
      onChange(createChangeEvent({ name, value: next?.value ?? null }));
    },
    [name, onChange],
  );

  return { groupRef, selectedColour, tabStopColour, onSwatchClickHandler, onGroupKeyDownHandler };
};
