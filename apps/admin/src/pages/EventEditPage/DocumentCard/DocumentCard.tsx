import { CardSection, FileField } from "~components";
import { EVENTS_TABLE, EventField } from "~services";

import { DOCUMENT_CARD_COPY } from "./DocumentCard.constants";
import type { DocumentCardProps } from "./DocumentCard.types";

export const DocumentCard = (props: DocumentCardProps) => {
  const { event } = props;
  const { id, documentMediaId } = event;

  return (
    <CardSection title={DOCUMENT_CARD_COPY.title}>
      <FileField
        label={DOCUMENT_CARD_COPY.fileLabel}
        tableName={EVENTS_TABLE}
        rowId={id}
        field={EventField.DocumentMediaId}
        effectiveValue={documentMediaId}
      />
    </CardSection>
  );
};
