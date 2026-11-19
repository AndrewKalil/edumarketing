import { Card } from "antd";

import { MarkdownField, SelectField, TextField } from "~components";
import { EVENTS_TABLE, EventField } from "~services";

import { EVENT_CARD_COPY, EVENT_CATEGORY_SELECT_OPTIONS, EVENT_DESCRIPTION_ROWS } from "./EventCard.constants";
import type { EventCardProps } from "./EventCard.types";

export const EventCard = (props: EventCardProps) => {
  const { event } = props;
  const { id, title, category, place, descriptionMd } = event;

  return (
    <Card title={EVENT_CARD_COPY.title}>
      <div className="flex flex-col gap-4">
        <TextField
          label={EVENT_CARD_COPY.titleLabel}
          tableName={EVENTS_TABLE}
          rowId={id}
          field={EventField.Title}
          effectiveValue={title}
          isRequired
        />
        <SelectField
          label={EVENT_CARD_COPY.categoryLabel}
          tableName={EVENTS_TABLE}
          rowId={id}
          field={EventField.Category}
          effectiveValue={category}
          options={EVENT_CATEGORY_SELECT_OPTIONS}
          isRequired
        />
        <TextField
          label={EVENT_CARD_COPY.placeLabel}
          tableName={EVENTS_TABLE}
          rowId={id}
          field={EventField.Place}
          effectiveValue={place}
          placeholder={EVENT_CARD_COPY.placePlaceholder}
        />
        <MarkdownField
          label={EVENT_CARD_COPY.descriptionLabel}
          tableName={EVENTS_TABLE}
          rowId={id}
          field={EventField.DescriptionMd}
          effectiveValue={descriptionMd}
          placeholder={EVENT_CARD_COPY.descriptionPlaceholder}
          rows={EVENT_DESCRIPTION_ROWS}
        />
      </div>
    </Card>
  );
};
