import { useCallback, useMemo, useState } from "react";
import { getPersonDisplayName } from "@edumarketing/domain";
import type { ChangeEvent } from "react";

import { useAutosaveList } from "~hooks";
import { TEAMS_TABLE, TeamField } from "~services";

import type { CoachPickerProps } from "./CoachPicker.types";

export const useCoachPicker = (props: CoachPickerProps) => {
  const { team, coaches } = props;
  const { commitAll } = useAutosaveList();
  const [isTyped, setIsTyped] = useState(team.coachPersonId === null && team.coachName !== null);
  const [typedName, setTypedName] = useState(team.coachName ?? "");

  const options = useMemo(
    () => coaches.map((coach) => ({ value: coach.id, label: getPersonDisplayName(coach) })),
    [coaches],
  );
  const isCoachArchived = team.coachPersonId !== null && !coaches.some((coach) => coach.id === team.coachPersonId);

  // Both columns are written together, so the database never sees a person and a typed name at once.
  const saveCoach = useCallback(
    (coachPersonId: string | null, coachName: string | null) =>
      commitAll([
        {
          tableName: TEAMS_TABLE,
          rowId: team.id,
          field: TeamField.CoachPersonId,
          value: coachPersonId,
          effectiveValue: team.coachPersonId,
        },
        {
          tableName: TEAMS_TABLE,
          rowId: team.id,
          field: TeamField.CoachName,
          value: coachName,
          effectiveValue: team.coachName,
        },
      ]),
    [commitAll, team.id, team.coachPersonId, team.coachName],
  );

  const onSelectHandler = useCallback(
    (event: ChangeEvent<{ value: string | null }>) => {
      const { value } = event.target;
      setTypedName("");
      saveCoach(value, null);
    },
    [saveCoach],
  );

  const onTypedNameChangeHandler = useCallback((event: ChangeEvent<HTMLInputElement>) => setTypedName(event.target.value), []);

  const onTypedNameBlurHandler = useCallback(() => {
    const trimmed = typedName.trim();
    // Leaving an empty box alone keeps a chosen staff coach from being cleared by accident.
    if (trimmed === "" && team.coachName === null) return;
    saveCoach(null, trimmed === "" ? null : trimmed);
  }, [typedName, team.coachName, saveCoach]);

  const onToggleModeHandler = useCallback(() => setIsTyped((previous) => !previous), []);

  const onClearHandler = useCallback(() => {
    setTypedName("");
    saveCoach(null, null);
  }, [saveCoach]);

  return {
    isTyped,
    typedName,
    options,
    hasCoach: team.coachPersonId !== null || team.coachName !== null,
    isCoachArchived,
    onSelectHandler,
    onTypedNameChangeHandler,
    onTypedNameBlurHandler,
    onToggleModeHandler,
    onClearHandler,
  };
};
