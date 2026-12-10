import { useCallback, useMemo } from "react";
import { PersonCategory, getTeamCoachName } from "@edumarketing/domain";
import { useQuery } from "@tanstack/react-query";

import { useAutosaveList, useAutosaveRow, useCurrentSchool } from "~hooks";
import { useOverlayRows } from "~providers";
import {
  PEOPLE_QUERY_KEYS,
  PEOPLE_TABLE,
  TEAMS_QUERY_KEYS,
  TEAMS_TABLE,
  getPeople,
  getTeams,
} from "~services";
import type { Person, Team } from "~services";

import { AthleticsStatus } from "../AthleticsPage.constants";
import { bySortOrder, getAthleticsStatus, getTeamIssues, normalizeTeam } from "../AthleticsPage.utils";
import { useAthleticsParams } from "./useAthleticsParams";
import type { TeamEntry } from "../AthleticsPage.types";

const NO_TEAMS: Team[] = [];
const NO_PEOPLE: Person[] = [];

// Live teams plus my draft. Everything the page changes is a draft change; nothing here talks to the site.
export const useAthleticsTeams = () => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";
  const isEnabled = schoolId !== "";
  const { createRow, archiveRow, restoreRow, deleteRow } = useAutosaveRow();
  const { reorder } = useAutosaveList();
  const { editId, focus, openTeam, closeTeam } = useAthleticsParams();

  const { data: liveTeams = NO_TEAMS, isLoading } = useQuery({
    queryKey: TEAMS_QUERY_KEYS.list(schoolId),
    queryFn: () => getTeams(schoolId),
    enabled: isEnabled,
    refetchOnWindowFocus: false,
  });
  const { data: livePeople = NO_PEOPLE } = useQuery({
    queryKey: PEOPLE_QUERY_KEYS.list(schoolId),
    queryFn: () => getPeople(schoolId),
    enabled: isEnabled,
    refetchOnWindowFocus: false,
  });

  const teamRows = useOverlayRows<Team>({ liveRows: liveTeams, tableName: TEAMS_TABLE, keyField: "id" });
  const peopleRows = useOverlayRows<Person>({ liveRows: livePeople, tableName: PEOPLE_TABLE, keyField: "id" });

  // Active staff, as the coach picker and the coach line need them. A person made in my draft counts too.
  const coaches = useMemo(
    () =>
      peopleRows
        .map((overlayRow) => overlayRow.row)
        .filter((person) => person.category === PersonCategory.Staff && (person.archivedAt ?? null) === null)
        .map((person) => ({ id: person.id, honorific: person.honorific ?? null, fullName: person.fullName ?? "" }))
        .filter((person) => person.fullName !== ""),
    [peopleRows],
  );

  const teamEntries = useMemo<TeamEntry[]>(
    () =>
      teamRows
        .map((overlayRow) => {
          const team = normalizeTeam(overlayRow.row);
          return {
            ...team,
            status: getAthleticsStatus({
              isNew: overlayRow.isNew,
              hasPendingChanges: overlayRow.hasPendingChanges,
              archivedAt: team.archivedAt,
            }),
            issues: getTeamIssues(team),
            coachDisplayName: getTeamCoachName(team, coaches),
          };
        })
        .sort(bySortOrder),
    [teamRows, coaches],
  );
  const newTeamIds = useMemo(
    () => new Set(teamRows.filter((overlayRow) => overlayRow.isNew).map((overlayRow) => overlayRow.row.id)),
    [teamRows],
  );
  const activeTeams = useMemo(() => teamEntries.filter((team) => team.status !== AthleticsStatus.Archived), [teamEntries]);
  const archivedTeams = useMemo(() => teamEntries.filter((team) => team.status === AthleticsStatus.Archived), [teamEntries]);
  const editTeam = useMemo(() => teamEntries.find((team) => team.id === editId) ?? null, [teamEntries, editId]);

  const onAddTeamHandler = useCallback(() => {
    const teamId = createRow({
      tableName: TEAMS_TABLE,
      initialValues: { name: "", sortOrder: teamEntries.length },
    });
    openTeam(teamId);
  }, [createRow, teamEntries.length, openTeam]);

  const onReorderTeamsHandler = useCallback(
    (teams: TeamEntry[]) =>
      reorder({
        tableName: TEAMS_TABLE,
        orderedIds: teams.map((team) => team.id),
        currentRows: activeTeams.map((team) => ({ id: team.id, sortOrder: team.sortOrder })),
      }),
    [reorder, activeTeams],
  );

  // A row made in this draft is deleted; a live one is archived.
  const onArchiveTeamHandler = useCallback(
    (teamId: string) => {
      const target = { tableName: TEAMS_TABLE, rowId: teamId };
      if (newTeamIds.has(teamId)) deleteRow(target);
      else archiveRow(target);
    },
    [newTeamIds, deleteRow, archiveRow],
  );
  const onRestoreTeamHandler = useCallback(
    (teamId: string) => restoreRow({ tableName: TEAMS_TABLE, rowId: teamId }),
    [restoreRow],
  );
  const onDeleteTeamHandler = useCallback(
    (teamId: string) => deleteRow({ tableName: TEAMS_TABLE, rowId: teamId }),
    [deleteRow],
  );

  return {
    isLoading,
    activeTeams,
    archivedTeams,
    coaches,
    newTeamIds,
    editTeam,
    focus,
    onOpenTeamHandler: openTeam,
    onCloseTeamHandler: closeTeam,
    onAddTeamHandler,
    onReorderTeamsHandler,
    onArchiveTeamHandler,
    onRestoreTeamHandler,
    onDeleteTeamHandler,
  };
};
