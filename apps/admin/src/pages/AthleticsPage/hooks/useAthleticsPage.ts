import { useCallback, useMemo } from "react";
import { PersonCategory, getTeamCoachName, groupHonoursByYear } from "@edumarketing/domain";
import { useQuery } from "@tanstack/react-query";
import type { HonourYearGroup } from "@edumarketing/domain";

import { useAutosaveList, useAutosaveRow, useCurrentSchool } from "~hooks";
import { useOverlayRows } from "~providers";
import {
  HONOURS_QUERY_KEYS,
  HONOURS_TABLE,
  PEOPLE_QUERY_KEYS,
  PEOPLE_TABLE,
  TEAMS_QUERY_KEYS,
  TEAMS_TABLE,
  getHonours,
  getPeople,
  getTeams,
} from "~services";
import type { Honour, Person, Team } from "~services";

import { ATHLETICS_FALLBACK_YEAR, AthleticsStatus, NUMERIC_YEAR_PATTERN } from "../AthleticsPage.constants";
import {
  bySortOrder,
  getAthleticsStatus,
  getTeamIssues,
  honourNeedsConfirming,
  normalizeHonour,
  normalizeTeam,
} from "../AthleticsPage.utils";
import { useAthleticsParams } from "./useAthleticsParams";
import type { HonourEntry, TeamEntry } from "../AthleticsPage.types";

const NO_TEAMS: Team[] = [];
const NO_HONOURS: Honour[] = [];
const NO_PEOPLE: Person[] = [];

// Live teams and honours plus my draft. Everything the page changes is a draft change; nothing here talks to the site.
export const useAthleticsPage = () => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";
  const isEnabled = schoolId !== "";
  const { createRow, archiveRow, restoreRow, deleteRow } = useAutosaveRow();
  const { reorder } = useAutosaveList();
  const { editId, focus, openTeam, closeTeam } = useAthleticsParams();

  const { data: liveTeams = NO_TEAMS, isLoading: isLoadingTeams } = useQuery({
    queryKey: TEAMS_QUERY_KEYS.list(schoolId),
    queryFn: () => getTeams(schoolId),
    enabled: isEnabled,
    refetchOnWindowFocus: false,
  });
  const { data: liveHonours = NO_HONOURS, isLoading: isLoadingHonours } = useQuery({
    queryKey: HONOURS_QUERY_KEYS.list(schoolId),
    queryFn: () => getHonours(schoolId),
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
  const honourRows = useOverlayRows<Honour>({ liveRows: liveHonours, tableName: HONOURS_TABLE, keyField: "id" });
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

  const honourEntries = useMemo<HonourEntry[]>(
    () =>
      honourRows
        .map((overlayRow) => {
          const honour = normalizeHonour(overlayRow.row);
          return {
            ...honour,
            status: getAthleticsStatus({
              isNew: overlayRow.isNew,
              hasPendingChanges: overlayRow.hasPendingChanges,
              archivedAt: honour.archivedAt,
            }),
            needsConfirming: honourNeedsConfirming(honour),
          };
        })
        .filter((honour) => honour.status !== AthleticsStatus.Archived),
    [honourRows],
  );
  const newHonourIds = useMemo(
    () => new Set(honourRows.filter((overlayRow) => overlayRow.isNew).map((overlayRow) => overlayRow.row.id)),
    [honourRows],
  );
  const honourGroups = useMemo<HonourYearGroup<HonourEntry>[]>(() => groupHonoursByYear(honourEntries), [honourEntries]);

  const onAddTeamHandler = useCallback(() => {
    const teamId = createRow({
      tableName: TEAMS_TABLE,
      initialValues: { name: "", sortOrder: teamEntries.length },
    });
    openTeam(teamId);
  }, [createRow, teamEntries.length, openTeam]);

  // A new honour starts in the newest numeric year, where the coach most often adds one.
  const onAddHonourHandler = useCallback(() => {
    const newestYear = honourGroups.find((group) => NUMERIC_YEAR_PATTERN.test(group.yearLabel))?.yearLabel;
    createRow({
      tableName: HONOURS_TABLE,
      initialValues: {
        yearLabel: newestYear ?? ATHLETICS_FALLBACK_YEAR,
        title: "",
        sortOrder: honourEntries.length,
      },
    });
  }, [createRow, honourGroups, honourEntries.length]);

  const onReorderTeamsHandler = useCallback(
    (teams: TeamEntry[]) =>
      reorder({
        tableName: TEAMS_TABLE,
        orderedIds: teams.map((team) => team.id),
        currentRows: activeTeams.map((team) => ({ id: team.id, sortOrder: team.sortOrder })),
      }),
    [reorder, activeTeams],
  );

  // Only the titles inside one year trade places, so only that year's rows are rewritten.
  const onReorderHonoursHandler = useCallback(
    (yearLabel: string, honours: HonourEntry[]) => {
      const group = honourGroups.find((candidate) => candidate.yearLabel === yearLabel);
      reorder({
        tableName: HONOURS_TABLE,
        orderedIds: honours.map((honour) => honour.id),
        currentRows: (group?.honours ?? []).map((honour) => ({ id: honour.id, sortOrder: honour.sortOrder })),
      });
    },
    [reorder, honourGroups],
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
  const onArchiveHonourHandler = useCallback(
    (honourId: string) => {
      const target = { tableName: HONOURS_TABLE, rowId: honourId };
      if (newHonourIds.has(honourId)) deleteRow(target);
      else archiveRow(target);
    },
    [newHonourIds, deleteRow, archiveRow],
  );

  return {
    isLoading: isLoadingTeams || isLoadingHonours,
    activeTeams,
    archivedTeams,
    honourGroups,
    honourCount: honourEntries.length,
    coaches,
    newTeamIds,
    editTeam,
    focus,
    onOpenTeamHandler: openTeam,
    onCloseTeamHandler: closeTeam,
    onAddTeamHandler,
    onAddHonourHandler,
    onReorderTeamsHandler,
    onReorderHonoursHandler,
    onArchiveTeamHandler,
    onRestoreTeamHandler,
    onDeleteTeamHandler,
    onArchiveHonourHandler,
  };
};
