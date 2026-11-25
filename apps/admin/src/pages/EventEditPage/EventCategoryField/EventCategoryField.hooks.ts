import { useCallback } from "react";
import { EventCategory } from "@edumarketing/domain";
import type { ChangeEvent } from "react";

import { useAutosaveList } from "~hooks";
import { EVENTS_TABLE, EventField } from "~services";

import type { EventCategoryFieldProps } from "./EventCategoryField.types";

export const useEventCategoryField = (props: EventCategoryFieldProps) => {
  const { event } = props;
  const { commitAll } = useAutosaveList();

  // A team only makes sense on an athletics event, so leaving Athletics clears it in the same atomic save.
  const onChangeHandler = useCallback(
    (changeEvent: ChangeEvent<{ value: string }>) => {
      const category = changeEvent.target.value;
      const shouldClearTeam = category !== EventCategory.Athletics && event.teamId !== null;
      commitAll([
        {
          tableName: EVENTS_TABLE,
          rowId: event.id,
          field: EventField.Category,
          value: category,
          effectiveValue: event.category,
        },
        ...(shouldClearTeam
          ? [{ tableName: EVENTS_TABLE, rowId: event.id, field: EventField.TeamId, value: null, effectiveValue: event.teamId }]
          : []),
      ]);
    },
    [commitAll, event.id, event.category, event.teamId],
  );

  return { onChangeHandler };
};
