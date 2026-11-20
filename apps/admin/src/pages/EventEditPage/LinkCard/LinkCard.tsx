import { CardSection, TextField } from "~components";
import { EVENTS_TABLE, EventField } from "~services";

import { LINK_CARD_COPY } from "./LinkCard.constants";
import type { LinkCardProps } from "./LinkCard.types";

export const LinkCard = (props: LinkCardProps) => {
  const { event } = props;
  const { id, linkLabel, linkUrl } = event;

  return (
    <CardSection title={LINK_CARD_COPY.title}>
      <TextField
        label={LINK_CARD_COPY.labelFieldLabel}
        tableName={EVENTS_TABLE}
        rowId={id}
        field={EventField.LinkLabel}
        effectiveValue={linkLabel}
        placeholder={LINK_CARD_COPY.labelFieldPlaceholder}
      />
      <TextField
        label={LINK_CARD_COPY.urlFieldLabel}
        tableName={EVENTS_TABLE}
        rowId={id}
        field={EventField.LinkUrl}
        effectiveValue={linkUrl}
        placeholder={LINK_CARD_COPY.urlFieldPlaceholder}
      />
    </CardSection>
  );
};
