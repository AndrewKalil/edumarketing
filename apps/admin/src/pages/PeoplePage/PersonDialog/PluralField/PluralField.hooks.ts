import { useCallback } from "react";
import { ChangeOp } from "@edumarketing/domain";
import type { CheckboxChangeEvent } from "antd";

import { useDraftStatus } from "~providers";
import { PEOPLE_TABLE, PersonField } from "~services";

import type { PluralFieldProps } from "./PluralField.types";

export const usePluralField = (props: PluralFieldProps) => {
  const { person } = props;
  const { enqueue } = useDraftStatus();

  // One title cannot stand for several people, so ticking the box also clears it; the titles go in the names.
  const onToggleHandler = useCallback(
    (event: CheckboxChangeEvent) => {
      const isPlural = event.target.checked;
      const change = { op: ChangeOp.Update, tableName: PEOPLE_TABLE, rowId: person.id };
      enqueue({
        changes: [
          { ...change, field: PersonField.IsPlural, value: isPlural },
          ...(isPlural ? [{ ...change, field: PersonField.Honorific, value: null }] : []),
        ],
      });
    },
    [enqueue, person.id],
  );

  return { onToggleHandler };
};
