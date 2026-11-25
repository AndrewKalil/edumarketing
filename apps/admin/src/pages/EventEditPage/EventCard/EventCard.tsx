import { EventCategory } from "@edumarketing/domain";

import { CardSection, MarkdownField, TextField } from "~components";
import { EVENTS_TABLE, EventField } from "~services";

import { EventCategoryField } from "../EventCategoryField";
import { EventTeamField } from "../EventTeamField";
import { EVENT_CARD_COPY, EVENT_DESCRIPTION_ROWS } from "./EventCard.constants";
import type { EventCardProps } from "./EventCard.types";

export const EventCard = (props: EventCardProps) => {
  const { event } = props;
  const { id, title, category, place, descriptionMd } = event;

  return (
    <CardSection title={EVENT_CARD_COPY.title}>
      <TextField
        label={EVENT_CARD_COPY.titleLabel}
        tableName={EVENTS_TABLE}
        rowId={id}
        field={EventField.Title}
        effectiveValue={title}
        isRequired
      />
      <EventCategoryField event={event} />
      {category === EventCategory.Athletics && <EventTeamField event={event} />}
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
    </CardSection>
  );
};
