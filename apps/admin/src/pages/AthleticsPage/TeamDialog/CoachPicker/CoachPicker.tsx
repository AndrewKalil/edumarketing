import { FormControlLabel, Input, Select } from "@kalortech/shared-components";
import { Button } from "antd";

import { getTeamInputId } from "../../AthleticsPage.utils";
import { COACH_PICKER_COPY, TEAM_DIALOG_COPY } from "../TeamDialog.constants";
import { useCoachPicker } from "./CoachPicker.hooks";
import type { CoachPickerProps } from "./CoachPicker.types";

// A coach is a staff member or a typed name, never both. Choosing one clears the other in the same save.
export const CoachPicker = (props: CoachPickerProps) => {
  const { team } = props;
  const {
    isTyped,
    typedName,
    options,
    hasCoach,
    isCoachArchived,
    onSelectHandler,
    onTypedNameChangeHandler,
    onTypedNameBlurHandler,
    onToggleModeHandler,
    onClearHandler,
  } = useCoachPicker(props);
  const inputId = getTeamInputId(team.id, "coach");

  return (
    <FormControlLabel label={TEAM_DIALOG_COPY.coachLabel} name={inputId} layout="vertical">
      <div className="flex flex-col gap-2">
        {isTyped ? (
          <Input
            id={inputId}
            name={inputId}
            value={typedName}
            placeholder={COACH_PICKER_COPY.typedPlaceholder}
            onChange={onTypedNameChangeHandler}
            onBlur={onTypedNameBlurHandler}
          />
        ) : (
          <Select<string | null>
            id={inputId}
            name={inputId}
            value={team.coachPersonId}
            options={options}
            placeholder={COACH_PICKER_COPY.staffPlaceholder}
            showSearch
            optionFilterProp="label"
            onChange={onSelectHandler}
          />
        )}
        {isCoachArchived && <p className="m-0 text-xs text-[color:var(--color-warning)]">{COACH_PICKER_COPY.archivedWarning}</p>}
        <div className="flex flex-wrap items-center gap-2">
          <Button type="link" className="h-auto p-0" onClick={onToggleModeHandler}>
            {isTyped ? COACH_PICKER_COPY.chooseStaff : COACH_PICKER_COPY.typeName}
          </Button>
          {hasCoach && (
            <Button type="link" className="h-auto p-0" onClick={onClearHandler}>
              {COACH_PICKER_COPY.clear}
            </Button>
          )}
        </div>
      </div>
    </FormControlLabel>
  );
};
