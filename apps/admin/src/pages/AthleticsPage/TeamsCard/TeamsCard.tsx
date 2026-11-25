import { CardSection, SortableList } from "~components";

import { ArchivedTeams } from "../ArchivedTeams";
import { AthleticsEmptyState } from "../AthleticsEmptyState";
import { ATHLETICS_EMPTY_COPY, ATHLETICS_PAGE_COPY } from "../AthleticsPage.constants";
import { useTeamsCard } from "./TeamsCard.hooks";
import type { TeamEntry } from "../AthleticsPage.types";
import type { TeamsCardProps } from "./TeamsCard.types";

// The teams in website order. Drag a row's handle (or use the keyboard) to reorder.
export const TeamsCard = (props: TeamsCardProps) => {
  const { activeTeams, archivedTeams, onAdd, onReorder, onOpen, onArchive, onRestore } = props;
  const { renderItemHandler, getHandleLabelHandler } = useTeamsCard(props);

  return (
    <CardSection title={ATHLETICS_PAGE_COPY.teamsTitle}>
      {activeTeams.length === 0 ? (
        <AthleticsEmptyState
          title={ATHLETICS_EMPTY_COPY.teamsTitle}
          hint={ATHLETICS_EMPTY_COPY.teamsHint}
          actionLabel={ATHLETICS_EMPTY_COPY.addTeam}
          onAction={onAdd}
        />
      ) : (
        <SortableList<TeamEntry>
          items={activeTeams}
          variant="plain"
          renderItem={renderItemHandler}
          getHandleLabel={getHandleLabelHandler}
          onReorder={onReorder}
        />
      )}
      <ArchivedTeams teams={archivedTeams} onOpen={onOpen} onArchive={onArchive} onRestore={onRestore} />
    </CardSection>
  );
};
