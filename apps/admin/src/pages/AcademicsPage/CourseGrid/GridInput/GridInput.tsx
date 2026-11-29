import { useEffect, useRef } from "react";
import { Input } from "@kalortech/shared-components";
import cn from "classnames";

import { AutosaveMode, useAutosaveField } from "~hooks";

import type { GridInputProps } from "../CourseGrid.types";

// A single-line field with no visible label (the grid's headings and subject names); autosaves on blur.
export const GridInput = (props: GridInputProps) => {
  const {
    tableName,
    rowId,
    field,
    effectiveValue,
    ariaLabel,
    placeholder,
    layout,
    isReadOnly,
    isStrong = false,
    shouldFocus = false,
    onFocused,
  } = props;
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { value, error, onChange, onBlur } = useAutosaveField<string>({
    tableName,
    rowId,
    field,
    effectiveValue,
    mode: AutosaveMode.Blur,
  });

  // A row just added: put the cursor in it once. Only the layout that is on screen can take focus.
  useEffect(() => {
    if (!shouldFocus) return;
    wrapperRef.current?.querySelector("input")?.focus();
    onFocused?.();
  }, [shouldFocus, onFocused]);

  const inputId = `${tableName}-${rowId}-${field}-${layout}`;

  return (
    <div ref={wrapperRef} className={cn("min-w-0 flex-1", isStrong && "[&_input]:font-semibold")}>
      <Input
        id={inputId}
        name={inputId}
        aria-label={ariaLabel}
        value={value}
        error={error}
        isReadOnly={isReadOnly}
        placeholder={placeholder}
        onChange={onChange}
        onBlur={onBlur}
      />
    </div>
  );
};
