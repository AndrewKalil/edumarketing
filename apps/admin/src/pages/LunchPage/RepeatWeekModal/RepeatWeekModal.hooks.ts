import { useCallback, useMemo, useState } from "react";
import { getRepeatTargetMondays } from "@edumarketing/domain";
import type { DatePickerProps } from "@kalortech/shared-components";

import { formatWeekLabel } from "../LunchPage.utils";
import { REPEAT_WEEK_COPY } from "./RepeatWeekModal.constants";
import type { RepeatWeekModalProps, RepeatWeekTarget } from "./RepeatWeekModal.types";

export const useRepeatWeekModal = (props: RepeatWeekModalProps) => {
  const { sourceMonday, existingMondays, onConfirm } = props;
  const [until, setUntil] = useState<string | null>(null);

  const onUntilChange = useCallback<NonNullable<DatePickerProps["onChange"]>>(
    (event) => setUntil(event.target.value),
    [],
  );

  // The weeks a repeat would fill, marked when they already have a menu. A range past the limit is an error.
  const { targets, error } = useMemo<{ targets: RepeatWeekTarget[]; error: string | undefined }>(() => {
    if (until === null) return { targets: [], error: undefined };
    try {
      const mondays = getRepeatTargetMondays({ sourceMonday, until });
      return {
        targets: mondays.map((monday) => ({
          monday,
          label: formatWeekLabel(monday),
          isSkipped: existingMondays.includes(monday),
        })),
        error: mondays.length === 0 ? REPEAT_WEEK_COPY.pickLater : undefined,
      };
    } catch (rangeError) {
      return { targets: [], error: rangeError instanceof Error ? rangeError.message : REPEAT_WEEK_COPY.pickLater };
    }
  }, [until, sourceMonday, existingMondays]);

  const onConfirmHandler = useCallback(() => {
    if (until !== null) onConfirm(until);
  }, [until, onConfirm]);

  return {
    until,
    targets,
    error,
    isConfirmDisabled: until === null || error !== undefined || targets.every((target) => target.isSkipped),
    onUntilChange,
    onConfirmHandler,
  };
};
