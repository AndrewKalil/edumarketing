import { ATHLETICS_PAGE_COPY } from "../AthleticsPage.constants";
import { TeamRow } from "../TeamRow";
import type { ArchivedTeamsProps } from "./ArchivedTeams.types";

// Archived teams stay out of the way until someone wants one back.
export const ArchivedTeams = (props: ArchivedTeamsProps) => {
  const { teams, onOpen, onArchive, onRestore } = props;

  if (teams.length === 0) return null;

  return (
    <details className="group">
      <summary className="cursor-pointer text-sm text-[color:var(--color-muted)]">
        {ATHLETICS_PAGE_COPY.archivedTeams(teams.length)}
      </summary>
      <div className="mt-2 flex flex-col gap-2">
        {teams.map((team) => (
          <TeamRow key={team.id} team={team} onOpen={onOpen} onArchive={onArchive} onRestore={onRestore} />
        ))}
      </div>
    </details>
  );
};
