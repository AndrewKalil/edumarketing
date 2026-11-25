import { FormControlLabel, Select } from "@kalortech/shared-components";

import { useIsReadOnly } from "~hooks";
import { EventField } from "~services";

import { EVENT_CARD_COPY, EVENT_CATEGORY_SELECT_OPTIONS } from "../EventCard/EventCard.constants";
import { useEventCategoryField } from "./EventCategoryField.hooks";
import type { EventCategoryFieldProps } from "./EventCategoryField.types";

// The category select. Leaving Athletics also clears the event's team in the same save.
export const EventCategoryField = (props: EventCategoryFieldProps) => {
  const { event } = props;
  const isReadOnly = useIsReadOnly();
  const { onChangeHandler } = useEventCategoryField(props);

  return (
    <FormControlLabel label={EVENT_CARD_COPY.categoryLabel} name={EventField.Category} required layout="vertical">
      <Select<string>
        id={EventField.Category}
        name={EventField.Category}
        value={event.category}
        options={EVENT_CATEGORY_SELECT_OPTIONS}
        isReadonly={isReadOnly}
        onChange={onChangeHandler}
      />
    </FormControlLabel>
  );
};
