import { useCallback } from "react";
import { Button } from "antd";
import { Trash2 } from "lucide-react";

import { DateField, TextField } from "~components";
import { useIsReadOnly } from "~providers";
import { TERMS_TABLE, TermField } from "~services";

import { TERM_ROW_COPY, TERMS_PAGE_COPY } from "../TermsPage.constants";
import { getTermInputId } from "../TermsPage.utils";
import type { TermRowProps } from "./TermRow.types";

// One term: name, begins, ends, mid-term note and a remove button. Fields autosave on blur or change.
export const TermRow = (props: TermRowProps) => {
  const { term, overlapNames, onRemove } = props;
  const { id, name, startsOn, endsOn, midtermNote } = term;
  const isReadOnly = useIsReadOnly();
  const onRemoveHandler = useCallback(() => onRemove(term), [onRemove, term]);
  const isEndBeforeStart = startsOn !== null && endsOn !== null && endsOn < startsOn;

  return (
    <div className="flex flex-col gap-2">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
        <TextField
          label={TERM_ROW_COPY.nameLabel}
          tableName={TERMS_TABLE}
          rowId={id}
          field={TermField.Name}
          inputId={getTermInputId(id, TermField.Name)}
          effectiveValue={name}
          isRequired
        />
        <DateField
          label={TERM_ROW_COPY.startsLabel}
          tableName={TERMS_TABLE}
          rowId={id}
          field={TermField.StartsOn}
          inputId={getTermInputId(id, TermField.StartsOn)}
          effectiveValue={startsOn}
        />
        <DateField
          label={TERM_ROW_COPY.endsLabel}
          tableName={TERMS_TABLE}
          rowId={id}
          field={TermField.EndsOn}
          inputId={getTermInputId(id, TermField.EndsOn)}
          effectiveValue={endsOn}
        />
        <TextField
          label={TERM_ROW_COPY.midtermLabel}
          tableName={TERMS_TABLE}
          rowId={id}
          field={TermField.MidtermNote}
          inputId={getTermInputId(id, TermField.MidtermNote)}
          effectiveValue={midtermNote}
          placeholder={TERM_ROW_COPY.midtermPlaceholder}
        />
      </div>
      {isEndBeforeStart && (
        <p role="alert" className="m-0 text-sm text-red-600">
          {TERM_ROW_COPY.endBeforeStart}
        </p>
      )}
      {overlapNames.length > 0 && (
        <p role="status" className="m-0 text-sm">
          {TERM_ROW_COPY.overlapsWith(overlapNames.join(", "))}
        </p>
      )}
      {!isReadOnly && (
        <div>
          <Button
            type="text"
            danger
            icon={<Trash2 size={14} aria-hidden="true" />}
            aria-label={TERMS_PAGE_COPY.removeLabel(name || TERMS_PAGE_COPY.untitled)}
            onClick={onRemoveHandler}
          >
            Remove
          </Button>
        </div>
      )}
    </div>
  );
};
