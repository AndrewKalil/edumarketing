import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";

import { useOverlayRows } from "~providers";
import { TEAMS_QUERY_KEYS, TEAMS_TABLE, getTeams } from "~services";
import type { Team } from "~services";

import { useCurrentSchool } from "../useCurrentSchool";
import type { TeamOption, TeamOptionSource } from "./useTeamOptions.types";

const NO_TEAMS: Team[] = [];
const UNTITLED_TEAM = "Untitled team";

// The school's teams as a select needs them: live teams plus my draft, active ones in website order. Archived teams are
// kept apart so a screen can still name one that something points at.
export const useTeamOptions = () => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";

  const { data: liveTeams = NO_TEAMS, isLoading } = useQuery({
    queryKey: TEAMS_QUERY_KEYS.list(schoolId),
    queryFn: () => getTeams(schoolId),
    enabled: schoolId !== "",
    refetchOnWindowFocus: false,
  });
  const overlayRows = useOverlayRows<Team>({ liveRows: liveTeams, tableName: TEAMS_TABLE, keyField: "id" });

  const teams = useMemo<TeamOptionSource[]>(
    () =>
      overlayRows
        .map((overlayRow) => ({
          id: overlayRow.row.id,
          name: overlayRow.row.name ?? "",
          sortOrder: overlayRow.row.sortOrder ?? 0,
          isArchived: (overlayRow.row.archivedAt ?? null) !== null,
        }))
        .sort((first, second) => first.sortOrder - second.sortOrder)
        .map(({ id, name, isArchived }) => ({ id, name, isArchived })),
    [overlayRows],
  );
  const options = useMemo<TeamOption[]>(
    () => teams.filter((team) => !team.isArchived).map((team) => ({ value: team.id, label: team.name.trim() || UNTITLED_TEAM })),
    [teams],
  );

  return { teams, options, isLoading };
};
