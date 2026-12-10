import { createElement, useMemo } from "react";
import { Tag } from "antd";

import { AddButton, BoardPage, PageLoader } from "~components";
import { useSetPageTitle, useSetTitleBadge } from "~hooks";

import { ATHLETICS_PAGE_COPY } from "../AthleticsPage.constants";
import { useAthleticsTeams } from "../hooks";
import { TeamDialog } from "../TeamDialog";
import { TeamsCard } from "../TeamsCard";

// The teams behind the website's Athletics page. Teams open in a modal on this page. Everything autosaves into my
// draft. The topbar's plus adds a team.
export const TeamsSection = () => {
  useSetPageTitle(ATHLETICS_PAGE_COPY.title);
  const {
    isLoading,
    activeTeams,
    archivedTeams,
    coaches,
    newTeamIds,
    editTeam,
    focus,
    onOpenTeamHandler,
    onCloseTeamHandler,
    onAddTeamHandler,
    onReorderTeamsHandler,
    onArchiveTeamHandler,
    onRestoreTeamHandler,
    onDeleteTeamHandler,
  } = useAthleticsTeams();

  const countBadge = useMemo(
    () => createElement(Tag, null, ATHLETICS_PAGE_COPY.teamCount(activeTeams.length)),
    [activeTeams.length],
  );
  useSetTitleBadge(countBadge);

  if (isLoading) return <PageLoader label={ATHLETICS_PAGE_COPY.loading} />;

  return (
    <BoardPage actions={<AddButton label={ATHLETICS_PAGE_COPY.addTeam} onClick={onAddTeamHandler} />}>
      <TeamsCard
        activeTeams={activeTeams}
        archivedTeams={archivedTeams}
        onAdd={onAddTeamHandler}
        onReorder={onReorderTeamsHandler}
        onOpen={onOpenTeamHandler}
        onArchive={onArchiveTeamHandler}
        onRestore={onRestoreTeamHandler}
      />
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
