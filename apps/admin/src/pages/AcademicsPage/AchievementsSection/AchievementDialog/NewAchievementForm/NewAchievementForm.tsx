import { FormControlLabel, Input } from "@kalortech/shared-components";

import { ACHIEVEMENT_DIALOG_COPY } from "../AchievementDialog.constants";
import { YearLabelInput } from "../YearLabelInput";
import { useNewAchievementForm } from "./NewAchievementForm.hooks";
import type { NewAchievementFormProps } from "./NewAchievementForm.types";

const NEW_TITLE_ID = "achievement-new-title";
const NEW_YEAR_ID = "achievement-new-year-label";

// Title and year of an achievement that is not in the draft yet. The rest of the dialog appears once it is saved.
export const NewAchievementForm = (props: NewAchievementFormProps) => {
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
  } = useNewAchievementForm(props);

  return (
    <div className="flex min-w-0 flex-col gap-5">
      <FormControlLabel label={ACHIEVEMENT_DIALOG_COPY.titleLabel} name={NEW_TITLE_ID} required layout="vertical">
        <Input
          id={NEW_TITLE_ID}
          name={NEW_TITLE_ID}
          value={title}
          isReadOnly={isReadOnly}
          placeholder={ACHIEVEMENT_DIALOG_COPY.titlePlaceholder}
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
      <span className="text-sm text-[color:var(--color-muted)]">{ACHIEVEMENT_DIALOG_COPY.createHint}</span>
    </div>
  );
};
