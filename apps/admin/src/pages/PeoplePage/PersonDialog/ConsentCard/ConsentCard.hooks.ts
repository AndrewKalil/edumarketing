import { useCallback, useState } from "react";
import { ChangeOp } from "@edumarketing/domain";
import { formatDate } from "@kalortech/shared-logic";
import type { CheckboxChangeEvent } from "antd";

import { useDraftStatus } from "~providers";
import { PEOPLE_TABLE, PersonField } from "~services";

import { needsConsent } from "../../PeoplePage.utils";
import type { ConsentCardProps } from "./ConsentCard.types";

export const useConsentCard = (props: ConsentCardProps) => {
  const { entry, isNewPerson } = props;
  const { person } = entry;
  const { enqueue } = useDraftStatus();
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const setConsent = useCallback(
    (recordedAt: string | null) =>
      enqueue({
        changes: [
          { op: ChangeOp.Update, tableName: PEOPLE_TABLE, rowId: person.id, field: PersonField.ConsentRecordedAt, value: recordedAt },
        ],
      }),
    [enqueue, person.id],
  );

  const onToggleHandler = useCallback(
    (event: CheckboxChangeEvent) => {
      if (event.target.checked) {
        setConsent(new Date().toISOString());
        return;
      }
      // A live student leaves the website the moment this publishes, so ask first.
      if (isNewPerson) setConsent(null);
      else setIsConfirmOpen(true);
    },
    [setConsent, isNewPerson],
  );

  // Clearing consent and archiving go in one batch: the database allows no consent only for an archived student.
  const onConfirmRemoveHandler = useCallback(() => {
    enqueue({
      changes: [
        { op: ChangeOp.Update, tableName: PEOPLE_TABLE, rowId: person.id, field: PersonField.ConsentRecordedAt, value: null },
        { op: ChangeOp.Archive, tableName: PEOPLE_TABLE, rowId: person.id, field: null, value: null },
      ],
    });
    setIsConfirmOpen(false);
  }, [enqueue, person.id]);

  const onCancelRemoveHandler = useCallback(() => setIsConfirmOpen(false), []);

  return {
    isRecorded: person.consentRecordedAt !== null,
    isMissing: needsConsent(person),
    recordedDate: person.consentRecordedAt === null ? null : formatDate(person.consentRecordedAt),
    isConfirmOpen,
    onToggleHandler,
    onConfirmRemoveHandler,
    onCancelRemoveHandler,
  };
};
