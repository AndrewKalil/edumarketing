import { FormControlLabel, Select } from "@kalortech/shared-components";
import { Link } from "react-router-dom";

import { useIsReadOnly } from "~hooks";
import { EventField } from "~services";

import { EVENT_TEAM_FIELD_COPY } from "./EventTeamField.constants";
import { useEventTeamField } from "./EventTeamField.hooks";
import type { EventTeamFieldProps } from "./EventTeamField.types";

// Which team an athletics event is about. The website links the event card to that team's box.
export const EventTeamField = (props: EventTeamFieldProps) => {
  const { event } = props;
  const isReadOnly = useIsReadOnly();
  const { options, hasNoTeams, isTeamUnavailable, athleticsPath, onChangeHandler } = useEventTeamField(props);

  return (
    <FormControlLabel label={EVENT_TEAM_FIELD_COPY.label} name={EventField.TeamId} layout="vertical">
      <div className="flex flex-col gap-1">
        <Select<string | undefined>
          id={EventField.TeamId}
          name={EventField.TeamId}
          value={event.teamId ?? undefined}
          options={options}
          placeholder={EVENT_TEAM_FIELD_COPY.placeholder}
          allowClear
          isReadonly={isReadOnly || hasNoTeams}
          onChange={onChangeHandler}
        />
        {isTeamUnavailable && (
          <p className="m-0 text-xs text-[color:var(--color-warning)]">{EVENT_TEAM_FIELD_COPY.archivedWarning}</p>
        )}
        {hasNoTeams && (
          <p className="m-0 text-sm text-[color:var(--color-muted)]">
            {EVENT_TEAM_FIELD_COPY.noTeamsYet} <Link to={athleticsPath}>{EVENT_TEAM_FIELD_COPY.addTeam}</Link>
          </p>
        )}
      </div>
    </FormControlLabel>
  );
};
