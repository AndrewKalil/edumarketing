import { useEffect, useRef } from "react";
import { Input } from "@kalortech/shared-components";

import { AutosaveMode, useAutosaveField } from "~hooks";

import type { ScheduleHeadingInputProps } from "./ScheduleHeadingInput.types";

// The schedule's name as the card title: no visible label, bold, autosaves on blur.
export const ScheduleHeadingInput = (props: ScheduleHeadingInputProps) => {
  const { tableName, rowId, field, effectiveValue, ariaLabel, placeholder, isReadOnly, shouldFocus = false, onFocused } =
    props;
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { value, error, onChange, onBlur } = useAutosaveField<string>({
    tableName,
    rowId,
    field,
    effectiveValue,
    mode: AutosaveMode.Blur,
  });

  // A schedule just added: put the cursor in its name once.
  useEffect(() => {
    if (!shouldFocus) return;
    wrapperRef.current?.querySelector("input")?.focus();
    onFocused?.();
  }, [shouldFocus, onFocused]);

  const inputId = `${tableName}-${rowId}-${field}`;

  return (
    <div ref={wrapperRef} className="min-w-0 flex-1 [&_input]:font-semibold">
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
