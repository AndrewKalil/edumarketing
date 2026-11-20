import { TextAreaField, TextField } from "~components";
import { LUNCH_WEEKS_TABLE, LunchWeekField } from "~services";

import { WEEK_DETAILS_COPY } from "./WeekDetails.constants";
import type { WeekDetailsProps } from "./WeekDetails.types";

// The week's own fields: an optional title and notes for parents.
export const WeekDetails = (props: WeekDetailsProps) => {
  const { week } = props;
  const { id, title, notesMd } = week;

  return (
    <div className="flex flex-col gap-4 rounded-lg border border-solid border-[color:var(--color-line)] bg-[color:var(--color-white)] p-4">
      <p className="m-0 text-sm text-[color:var(--color-muted)]">{WEEK_DETAILS_COPY.description}</p>
      <TextField
        label={WEEK_DETAILS_COPY.titleLabel}
        tableName={LUNCH_WEEKS_TABLE}
        rowId={id}
        field={LunchWeekField.Title}
        effectiveValue={title}
      />
      <TextAreaField
        label={WEEK_DETAILS_COPY.notesLabel}
        tableName={LUNCH_WEEKS_TABLE}
        rowId={id}
        field={LunchWeekField.NotesMd}
        effectiveValue={notesMd}
        rows={3}
      />
    </div>
  );
};
