import { FormControlLabel, Switch } from "@kalortech/shared-components";
import { Alert, Card } from "antd";

import { DateTimeField } from "~components";
import { useIsReadOnly } from "~providers";
import { EVENTS_TABLE, EventField } from "~services";

import { DATE_TIME_CARD_COPY } from "./DateTimeCard.constants";
import { useDateTimeCard } from "./DateTimeCard.hooks";
import { getTimezoneCity } from "./DateTimeCard.utils";
import type { DateTimeCardProps } from "./DateTimeCard.types";

export const DateTimeCard = (props: DateTimeCardProps) => {
  const { event, timezone } = props;
  const { id, startsAt, endsAt, isAllDay } = event;
  const isReadOnly = useIsReadOnly();
  const { hasPastWarning, endWarning, previewSentence, onAllDayChangeHandler } = useDateTimeCard(props);

  return (
    <Card title={DATE_TIME_CARD_COPY.title}>
      <div className="flex flex-col gap-4">
        <FormControlLabel label={DATE_TIME_CARD_COPY.allDayLabel} name={EventField.IsAllDay}>
          <Switch
            id={EventField.IsAllDay}
            name={EventField.IsAllDay}
            value={isAllDay}
            isReadonly={isReadOnly}
            onChange={onAllDayChangeHandler}
          />
        </FormControlLabel>
        <DateTimeField
          label={isAllDay ? DATE_TIME_CARD_COPY.startsOnLabel : DATE_TIME_CARD_COPY.startsLabel}
          tableName={EVENTS_TABLE}
          rowId={id}
          field={EventField.StartsAt}
          effectiveValue={startsAt}
          isDateOnly={isAllDay}
          isRequired
        />
        {hasPastWarning && <Alert type="warning" showIcon title={DATE_TIME_CARD_COPY.pastWarning} />}
        <DateTimeField
          label={isAllDay ? DATE_TIME_CARD_COPY.endsOnLabel : DATE_TIME_CARD_COPY.endsLabel}
          tableName={EVENTS_TABLE}
          rowId={id}
          field={EventField.EndsAt}
          effectiveValue={endsAt}
          isDateOnly={isAllDay}
          warning={endWarning}
        />
        <p className="m-0 text-sm">{DATE_TIME_CARD_COPY.timezoneNote(getTimezoneCity(timezone))}</p>
        <p className="m-0 text-sm" aria-live="polite">
          {`${DATE_TIME_CARD_COPY.previewPrefix} ${previewSentence}`}
        </p>
      </div>
    </Card>
  );
};
