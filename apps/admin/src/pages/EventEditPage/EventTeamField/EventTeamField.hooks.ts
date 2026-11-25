import { useCallback, useMemo } from "react";
import type { ChangeEvent } from "react";

import { SchoolRoutePath } from "~constants";
import { useAutosaveList, useCurrentSchool, useTeamOptions } from "~hooks";
import { EVENTS_TABLE, EventField } from "~services";

import { EVENT_TEAM_FIELD_COPY } from "./EventTeamField.constants";
import type { EventTeamFieldProps } from "./EventTeamField.types";

export const useEventTeamField = (props: EventTeamFieldProps) => {
  const { event } = props;
  const { teams, options: activeOptions } = useTeamOptions();
  const { commitAll } = useAutosaveList();
  const { getSchoolPath } = useCurrentSchool();

  // A linked team that is archived (or gone) is not in the active list; keep it visible so the choice is not lost.
  const linkedTeam = useMemo(() => teams.find((team) => team.id === event.teamId) ?? null, [teams, event.teamId]);
  const isTeamUnavailable = event.teamId !== null && (linkedTeam === null || linkedTeam.isArchived);
  const options = useMemo(
    () =>
      isTeamUnavailable && event.teamId !== null
        ? [
            ...activeOptions,
            { value: event.teamId, label: linkedTeam?.name.trim() || EVENT_TEAM_FIELD_COPY.unavailableTeam, disabled: true },
          ]
        : activeOptions,
    [activeOptions, isTeamUnavailable, event.teamId, linkedTeam],
  );

  const onChangeHandler = useCallback(
    (changeEvent: ChangeEvent<{ value: string | undefined }>) =>
      commitAll([
        {
          tableName: EVENTS_TABLE,
          rowId: event.id,
          field: EventField.TeamId,
          value: changeEvent.target.value ?? null,
          effectiveValue: event.teamId,
        },
      ]),
    [commitAll, event.id, event.teamId],
  );

  return {
    options,
    hasNoTeams: teams.length === 0,
    isTeamUnavailable,
    athleticsPath: getSchoolPath(SchoolRoutePath.Athletics),
    onChangeHandler,
  };
};
