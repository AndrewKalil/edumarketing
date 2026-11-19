import { useCallback } from "react";
import { formatDateRange, isEventPast } from "@edumarketing/domain";

import { useAutosaveList } from "~hooks";

import { DATE_TIME_CARD_COPY } from "./DateTimeCard.constants";
import { getAllDayChanges } from "./DateTimeCard.utils";
import type { DateTimeCardProps } from "./DateTimeCard.types";

export const useDateTimeCard = (options: DateTimeCardProps) => {
  const { event, isNew, timezone, now } = options;
  const { startsAt, endsAt, isAllDay } = event;
  const { commitAll } = useAutosaveList();

  const onAllDayChangeHandler = useCallback(
    (changeEvent: { target: { value: boolean } }) =>
      commitAll(getAllDayChanges({ event, isAllDay: changeEvent.target.value, timezone })),
    [commitAll, event, timezone],
  );

  // Warnings, not errors: a past start only matters for an event someone is just creating.
  const hasPastWarning = isNew && isEventPast({ startsAt, isAllDay }, { now, timezone });
  const endWarning =
    endsAt !== null && new Date(endsAt).getTime() < new Date(startsAt).getTime()
      ? DATE_TIME_CARD_COPY.endBeforeStart
      : undefined;
  const previewSentence = formatDateRange({ startsAt, endsAt, isAllDay }, timezone);

  return { hasPastWarning, endWarning, previewSentence, onAllDayChangeHandler };
};
