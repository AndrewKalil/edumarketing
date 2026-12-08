import { SelectField, TextField } from "~components";
import { emptyToNull } from "~hooks";
import { DIVISIONS_TABLE, DivisionField } from "~services";

import { DIVISION_DIALOG_COPY, NO_VALUE } from "../../DivisionsSection.constants";
import type { DivisionLeaderFieldsProps } from "./DivisionLeaderFields.types";

// Who leads the division and what they are called. One person may lead several divisions.
export const DivisionLeaderFields = (props: DivisionLeaderFieldsProps) => {
  const { view, leaderOptions } = props;
  const { division, alsoLeads } = view;

  return (
    <div className="flex flex-col gap-1">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <TextField
          label={DIVISION_DIALOG_COPY.leaderTitleLabel}
          tableName={DIVISIONS_TABLE}
          rowId={division.id}
          field={DivisionField.LeaderTitle}
          effectiveValue={division.leaderTitle}
          placeholder={DIVISION_DIALOG_COPY.leaderTitlePlaceholder}
        />
        <SelectField<string>
          label={DIVISION_DIALOG_COPY.leaderLabel}
          tableName={DIVISIONS_TABLE}
          rowId={division.id}
          field={DivisionField.LeaderPersonId}
          effectiveValue={division.leaderPersonId ?? NO_VALUE}
          options={leaderOptions}
          normalize={emptyToNull}
        />
      </div>
      {alsoLeads.length > 0 && (
        <p className="m-0 text-sm text-[color:var(--color-muted)]">{DIVISION_DIALOG_COPY.alsoLeads(alsoLeads)}</p>
      )}
    </div>
  );
};
