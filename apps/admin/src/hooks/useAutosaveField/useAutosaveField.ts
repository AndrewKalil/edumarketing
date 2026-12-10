import { useCallback, useState } from "react";
import { ChangeOp } from "@edumarketing/domain";
import { equals } from "ramda";

import { RejectionReason, useDraftStatus } from "~providers";

import { AUTOSAVE_COPY, AutosaveMode } from "./useAutosaveField.constants";
import { toJsonIdentity } from "./useAutosaveField.utils";
import type {
  AutosaveChangeEventLike,
  UseAutosaveFieldOptions,
  UseAutosaveFieldResult,
} from "./useAutosaveField.types";

// Binds one column to an input: `<Input name="title" {...useAutosaveField(...)} />`. No Save button, no save handler.
export const useAutosaveField = <TValue,>(
  options: UseAutosaveFieldOptions<TValue>,
): UseAutosaveFieldResult<TValue> => {
  const { tableName, rowId, field, effectiveValue, mode, validate, normalize } = options;
  const toJson = options.toJson ?? toJsonIdentity;
  const { enqueue } = useDraftStatus();

  const [localValue, setLocalValue] = useState<TValue>(effectiveValue);
  const [syncedValue, setSyncedValue] = useState<TValue>(effectiveValue);
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // The server round trip wins, but never overwrites what is being typed right now.
  if (!equals(syncedValue, effectiveValue)) {
    setSyncedValue(effectiveValue);
    if (!isEditing) setLocalValue(effectiveValue);
  }

  const onRejectedHandler = useCallback((reason: RejectionReason) => {
    setIsEditing(false);
    if (reason === RejectionReason.Invalid) setError(AUTOSAVE_COPY.invalidValue);
  }, []);

  const commit = useCallback(
    (value: TValue) => {
      const canonical = normalize ? normalize(value) : value;
      const validationError = validate?.(canonical) ?? null;
      setError(validationError);
      if (validationError) return;

      setIsEditing(false);
      const canonicalEffective = normalize ? normalize(effectiveValue) : effectiveValue;
      if (equals(canonical, canonicalEffective)) return;

      enqueue({
        changes: [
          { op: ChangeOp.Update, tableName, rowId, field, value: toJson(canonical) },
        ],
        onRejected: onRejectedHandler,
      });
    },
    [normalize, validate, effectiveValue, enqueue, tableName, rowId, field, toJson, onRejectedHandler],
  );

  const onChangeHandler = useCallback(
    (event: AutosaveChangeEventLike<TValue>) => {
      const { value } = event.target;
      setLocalValue(value);
      if (mode === AutosaveMode.Change) {
        commit(value);
        return;
      }
      setIsEditing(true);
    },
    [mode, commit],
  );

  const onBlurHandler = useCallback(() => {
    if (mode === AutosaveMode.Blur && isEditing) commit(localValue);
  }, [mode, isEditing, commit, localValue]);

  const onCommitHandler = useCallback(
    (nextValue: TValue) => {
      setLocalValue(nextValue);
      commit(nextValue);
    },
    [commit],
  );

  return {
    value: localValue,
    error: error ?? undefined,
    onChange: onChangeHandler,
    onBlur: onBlurHandler,
    onCommit: onCommitHandler,
  };
};
