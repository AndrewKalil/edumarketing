import { CardSection, SwitchField } from "~components";
import { EVENTS_TABLE, EventField } from "~services";

import { VISIBILITY_CARD_COPY } from "./VisibilityCard.constants";
import type { VisibilityCardProps } from "./VisibilityCard.types";

export const VisibilityCard = (props: VisibilityCardProps) => {
  const { event } = props;
  const { id, isHidden } = event;

  return (
    <CardSection title={VISIBILITY_CARD_COPY.title}>
      <div className="flex flex-col gap-1">
        <SwitchField
          label={VISIBILITY_CARD_COPY.hideLabel}
          tableName={EVENTS_TABLE}
          rowId={id}
          field={EventField.IsHidden}
          effectiveValue={isHidden}
        />
        <p className="m-0 text-sm text-[color:var(--color-muted)]">{VISIBILITY_CARD_COPY.hideHelp}</p>
      </div>
    </CardSection>
  );
};
