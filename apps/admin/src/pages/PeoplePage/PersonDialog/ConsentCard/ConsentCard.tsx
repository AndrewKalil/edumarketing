import { Checkbox } from "antd";
import cn from "classnames";

import { CardSection, TextField } from "~components";
import { PEOPLE_TABLE, PersonField } from "~services";

import { PersonFocusField } from "../../PeoplePage.constants";
import { getPersonInputId } from "../../PeoplePage.utils";
import { RemoveConsentConfirm } from "../RemoveConsentConfirm";
import { CONSENT_CARD_COPY } from "./ConsentCard.constants";
import { useConsentCard } from "./ConsentCard.hooks";
import type { ConsentCardProps } from "./ConsentCard.types";

// Consent is a gate: the card is amber until it is recorded, and removing it from a live student takes them off the site.
export const ConsentCard = (props: ConsentCardProps) => {
  const { entry } = props;
  const { person } = entry;
  const { isRecorded, isMissing, recordedDate, isConfirmOpen, onToggleHandler, onConfirmRemoveHandler, onCancelRemoveHandler } =
    useConsentCard(props);

  return (
    <div
      id={getPersonInputId(person.id, PersonFocusField.Consent)}
      className={cn("rounded-[var(--radius-sheet)]", isMissing && "px-3 ring-1 ring-[color:var(--color-warning-border)]")}
    >
      <CardSection isFlush title={CONSENT_CARD_COPY.title}>
        <Checkbox checked={isRecorded} onChange={onToggleHandler}>
          <span className="font-semibold">{CONSENT_CARD_COPY.checkboxLabel}</span>
        </Checkbox>
        {recordedDate && <p className="m-0 -mt-3 text-xs text-[color:var(--color-muted)]">{CONSENT_CARD_COPY.recorded(recordedDate)}</p>}
        <TextField
          label={CONSENT_CARD_COPY.noteLabel}
          tableName={PEOPLE_TABLE}
          rowId={person.id}
          field={PersonField.ConsentNote}
          inputId={getPersonInputId(person.id, PersonField.ConsentNote)}
          effectiveValue={person.consentNote}
          placeholder={CONSENT_CARD_COPY.notePlaceholder}
        />
        <p className="m-0 -mt-3 text-xs text-[color:var(--color-muted)]">{CONSENT_CARD_COPY.help}</p>
      </CardSection>
      <RemoveConsentConfirm isOpen={isConfirmOpen} onConfirm={onConfirmRemoveHandler} onCancel={onCancelRemoveHandler} />
    </div>
  );
};
