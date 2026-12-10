import { FormControlLabel, Input } from "@kalortech/shared-components";

import { HONOUR_DIALOG_COPY } from "../HonourDialog.constants";
import { YearLabelInput } from "../YearLabelInput";
import { useNewHonourForm } from "./NewHonourForm.hooks";
import type { NewHonourFormProps } from "./NewHonourForm.types";

const NEW_TITLE_ID = "honour-new-title";
const NEW_YEAR_ID = "honour-new-year-label";

// Title and year of an honour that is not in the draft yet. The rest of the dialog appears once it is saved.
export const NewHonourForm = (props: NewHonourFormProps) => {
  const { suggestions } = props;
  const {
    title,
    yearLabel,
    isReadOnly,
    onTitleChangeHandler,
    onYearChangeHandler,
    onTitleBlurHandler,
    onYearBlurHandler,
    onPickHandler,
  } = useNewHonourForm(props);

  return (
    <div className="flex min-w-0 flex-col gap-5">
      <FormControlLabel label={HONOUR_DIALOG_COPY.titleLabel} name={NEW_TITLE_ID} required layout="vertical">
        <Input
          id={NEW_TITLE_ID}
          name={NEW_TITLE_ID}
          value={title}
          isReadOnly={isReadOnly}
          placeholder={HONOUR_DIALOG_COPY.titlePlaceholder}
          onChange={onTitleChangeHandler}
          onBlur={onTitleBlurHandler}
        />
      </FormControlLabel>
      <YearLabelInput
        inputId={NEW_YEAR_ID}
        value={yearLabel}
        isReadOnly={isReadOnly}
        suggestions={suggestions}
        onChange={onYearChangeHandler}
        onBlur={onYearBlurHandler}
        onPick={onPickHandler}
      />
      <span className="text-sm text-[color:var(--color-muted)]">{HONOUR_DIALOG_COPY.createHint}</span>
    </div>
  );
};
