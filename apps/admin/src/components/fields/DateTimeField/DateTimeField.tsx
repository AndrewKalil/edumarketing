import { useCallback, useMemo } from "react";
import { DatePicker, DateTimePicker, FormControlLabel } from "@kalortech/shared-components";

import { AutosaveMode, useAutosaveField, useCurrentSchool } from "~hooks";
import { useIsReadOnly } from "~providers";

import { DEFAULT_TIMEZONE } from "./DateTimeField.constants";
import { fromDayValue, fromPickerValue, toDayValue, toPickerValue } from "./DateTimeField.utils";
import type { DateTimeFieldProps, PickerChange } from "./DateTimeField.types";

// A date and time (or only a day) saved on every change. Values are stored in UTC and picked in the school's time
// zone, whatever zone the browser is in.
export const DateTimeField = (props: DateTimeFieldProps) => {
  const { label, tableName, rowId, field, effectiveValue, isReadOnly, isRequired, isDateOnly = false, warning } = props;
  const isContextReadOnly = useIsReadOnly();
  const { school } = useCurrentSchool();
  const timezone = school?.timezone ?? DEFAULT_TIMEZONE;
  const { value, error, onChange } = useAutosaveField<string | null>({
    tableName,
    rowId,
    field,
    effectiveValue,
    mode: AutosaveMode.Change,
  });

  const timeValue = useMemo(() => toPickerValue(value, timezone), [value, timezone]);
  const dayValue = useMemo(() => toDayValue(value, timezone), [value, timezone]);

  const onTimeChangeHandler = useCallback(
    (event: PickerChange) => onChange({ target: { value: fromPickerValue(event.target.value, timezone) } }),
    [onChange, timezone],
  );
  const onDayChangeHandler = useCallback(
    (event: PickerChange) => onChange({ target: { value: fromDayValue(event.target.value, timezone) } }),
    [onChange, timezone],
  );

  return (
    <FormControlLabel label={label} name={field} required={isRequired} layout="vertical">
      {isDateOnly ? (
        <DatePicker
          id={field}
          name={field}
          value={dayValue}
          error={error ?? warning}
          isReadonly={isReadOnly || isContextReadOnly}
          onChange={onDayChangeHandler}
        />
      ) : (
        <DateTimePicker
          id={field}
          name={field}
          value={timeValue}
          error={error ?? warning}
          isReadonly={isReadOnly || isContextReadOnly}
          onChange={onTimeChangeHandler}
        />
      )}
    </FormControlLabel>
  );
};
