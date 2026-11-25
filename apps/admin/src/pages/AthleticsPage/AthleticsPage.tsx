import { createElement, useMemo } from "react";
import { Spin, Tag } from "antd";

import { BoardPage } from "~components";
import { useSetPageTitle, useSetTitleBadge } from "~hooks";

import { AthleticsAddButton } from "./AthleticsAddButton";
import { ATHLETICS_PAGE_COPY } from "./AthleticsPage.constants";
import { HonoursCard } from "./HonoursCard";
import { useAthleticsPage } from "./hooks";
import { TeamDialog } from "./TeamDialog";
import { TeamsCard } from "./TeamsCard";

// The teams and honours behind the website's Athletics page. Teams open in a modal on this page; honours are edited in
// place. Everything autosaves into my draft. The topbar's plus adds a team.
export const AthleticsPage = () => {
  useSetPageTitle(ATHLETICS_PAGE_COPY.title);
  const {
    isLoading,
    activeTeams,
    archivedTeams,
    honourGroups,
    coaches,
    newTeamIds,
    editTeam,
    focus,
    onOpenTeamHandler,
    onCloseTeamHandler,
    onAddTeamHandler,
    onAddHonourHandler,
    onReorderTeamsHandler,
    onReorderHonoursHandler,
    onArchiveTeamHandler,
    onRestoreTeamHandler,
    onDeleteTeamHandler,
    onArchiveHonourHandler,
  } = useAthleticsPage();

  const titleBadge = useMemo(
    () => createElement(Tag, null, ATHLETICS_PAGE_COPY.teamCount(activeTeams.length)),
    [activeTeams.length],
  );
  useSetTitleBadge(titleBadge);

  if (isLoading) return <Spin aria-label={ATHLETICS_PAGE_COPY.loading} />;

  return (
    <BoardPage
      description={ATHLETICS_PAGE_COPY.description}
      actions={<AthleticsAddButton label={ATHLETICS_PAGE_COPY.addTeam} onClick={onAddTeamHandler} />}
    >
      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <TeamsCard
          activeTeams={activeTeams}
          archivedTeams={archivedTeams}
          onAdd={onAddTeamHandler}
          onReorder={onReorderTeamsHandler}
          onOpen={onOpenTeamHandler}
          onArchive={onArchiveTeamHandler}
          onRestore={onRestoreTeamHandler}
        />
        <HonoursCard
          groups={honourGroups}
          onAdd={onAddHonourHandler}
          onReorder={onReorderHonoursHandler}
          onArchive={onArchiveHonourHandler}
        />
      </div>
      <TeamDialog
        entry={editTeam}
        coaches={coaches}
        isNewTeam={editTeam !== null && newTeamIds.has(editTeam.id)}
        focus={focus}
        onClose={onCloseTeamHandler}
        onArchive={onArchiveTeamHandler}
        onRestore={onRestoreTeamHandler}
        onDelete={onDeleteTeamHandler}
      />
    </BoardPage>
  );
};
