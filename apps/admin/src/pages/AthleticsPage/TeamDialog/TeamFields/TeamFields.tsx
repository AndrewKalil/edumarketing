import { CardSection, TextField } from "~components";
import { TEAMS_TABLE, TeamField } from "~services";

import { TeamFocusField } from "../../AthleticsPage.constants";
import { getTeamFocusId, getTeamInputId } from "../../AthleticsPage.utils";
import { CoachPicker } from "../CoachPicker";
import { TEAM_DIALOG_COPY } from "../TeamDialog.constants";
import type { TeamFieldsProps } from "./TeamFields.types";

// What a team box on the website is made of, in the order it reads: name, who plays, who coaches.
export const TeamFields = (props: TeamFieldsProps) => {
  const { team, coaches } = props;

  return (
    <CardSection isFlush title={TEAM_DIALOG_COPY.teamTitle}>
      <div id={getTeamFocusId(team.id, TeamFocusField.Name)}>
        <TextField
          label={TEAM_DIALOG_COPY.nameLabel}
          tableName={TEAMS_TABLE}
          rowId={team.id}
          field={TeamField.Name}
          inputId={getTeamInputId(team.id, TeamField.Name)}
          effectiveValue={team.name}
          placeholder={TEAM_DIALOG_COPY.namePlaceholder}
          isRequired
        />
      </div>
      <div id={getTeamFocusId(team.id, TeamFocusField.Groups)}>
        <TextField
          label={TEAM_DIALOG_COPY.groupsLabel}
          tableName={TEAMS_TABLE}
          rowId={team.id}
          field={TeamField.GroupsText}
          inputId={getTeamInputId(team.id, TeamField.GroupsText)}
          effectiveValue={team.groupsText}
          placeholder={TEAM_DIALOG_COPY.groupsPlaceholder}
        />
      </div>
      <div id={getTeamFocusId(team.id, TeamFocusField.Coach)}>
        <CoachPicker team={team} coaches={coaches} />
      </div>
    </CardSection>
  );
};
