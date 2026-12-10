import { getTeamAnchorId } from "@edumarketing/domain";
import cn from "classnames";

import { EmptyNote, Section } from "~components";
import { TEAMS_COPY } from "~constants/copy/athletics";
import ui from "~styles/ui.module.scss";
import { Band } from "~utils";

import { AthleticsSectionId } from "../AthleticsPage.constants";
import { TeamBox } from "../TeamBox";
import { SQUARE_GRID_TEAM_COUNT } from "./TeamsSection.constants";
import { useTargetedAnchor } from "./TeamsSection.hooks";
import styles from "./TeamsSection.module.scss";
import type { TeamsSectionProps } from "./TeamsSection.types";

export const TeamsSection = (props: TeamsSectionProps) => {
  const { teams } = props;
  const targetedAnchor = useTargetedAnchor();
  // Four teams read better as a 2 by 2 grid than as three and one.
  const isSquareGrid = teams.length === SQUARE_GRID_TEAM_COUNT;

  return (
    <Section band={Band.Tint} id={AthleticsSectionId.Teams}>
      <h2 className={ui.h2}>{TEAMS_COPY.heading}</h2>
      {teams.length > 0 ? (
        <div className={cn(styles.boxes, isSquareGrid && styles.square)}>
          {teams.map((team) => (
            <TeamBox isTargeted={targetedAnchor === getTeamAnchorId(team.id)} key={team.id} team={team} />
          ))}
        </div>
      ) : (
        <EmptyNote isOnTint text={TEAMS_COPY.emptyText} title={TEAMS_COPY.emptyTitle} />
      )}
    </Section>
  );
};
