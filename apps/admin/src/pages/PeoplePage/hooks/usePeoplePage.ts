import { useCallback, useMemo } from "react";
import { PersonCategory, PersonDivision, PersonGender, PersonRole } from "@edumarketing/domain";
import { useQuery } from "@tanstack/react-query";

import { useAutosaveList, useAutosaveRow, useCurrentSchool } from "~hooks";
import { useOverlayRows } from "~providers";
import { PEOPLE_QUERY_KEYS, PEOPLE_TABLE, SCHOOL_YEARS_QUERY_KEYS, getPeople, getSchoolYears } from "~services";
import type { Person } from "~services";

import { PeopleTab } from "../PeoplePage.constants";
import { bySortOrder, filterPeople, getPersonStatus, needsConsent, normalizePerson } from "../PeoplePage.utils";
import { usePeopleParams } from "./usePeopleParams";
import type { PersonEntry } from "../PeoplePage.types";

// Live people plus my draft. Everything the page changes is a draft change; nothing here talks to the site.
export const usePeoplePage = () => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";
  const isEnabled = schoolId !== "";
  const { createRow, archiveRow, restoreRow, deleteRow } = useAutosaveRow();
  const { reorder } = useAutosaveList();
  const { tab, yearId: yearParam, needsConsentOnly, editId, focus, setTab, setYear, setNeedsConsentOnly, openPerson, closePerson } =
    usePeopleParams();

  const { data: livePeople = [], isLoading: isLoadingPeople } = useQuery({
    queryKey: PEOPLE_QUERY_KEYS.list(schoolId),
    queryFn: () => getPeople(schoolId),
    enabled: isEnabled,
    refetchOnWindowFocus: false,
  });
  const { data: schoolYears = [], isLoading: isLoadingYears } = useQuery({
    queryKey: SCHOOL_YEARS_QUERY_KEYS.list(schoolId),
    queryFn: () => getSchoolYears(schoolId),
    enabled: isEnabled,
    refetchOnWindowFocus: false,
  });
  const overlayRows = useOverlayRows<Person>({ liveRows: livePeople, tableName: PEOPLE_TABLE, keyField: "id" });

  const entries = useMemo<PersonEntry[]>(
    () =>
      overlayRows
        .map((overlayRow) => {
          const person = normalizePerson(overlayRow.row);
          return {
            person,
            status: getPersonStatus({
              isNew: overlayRow.isNew,
              hasPendingChanges: overlayRow.hasPendingChanges,
              archivedAt: person.archivedAt,
            }),
          };
        })
        .sort((first, second) => bySortOrder(first.person, second.person)),
    [overlayRows],
  );
  const newPersonIds = useMemo(
    () => new Set(overlayRows.filter((overlayRow) => overlayRow.isNew).map((overlayRow) => overlayRow.row.id)),
    [overlayRows],
  );
  const activePeople = useMemo(
    () => entries.map((entry) => entry.person).filter((person) => person.archivedAt === null),
    [entries],
  );

  const currentYear = useMemo(() => schoolYears.find((year) => year.isCurrent) ?? schoolYears[0] ?? null, [schoolYears]);
  const yearId = yearParam ?? currentYear?.id ?? "";
  const selectedYear = useMemo(() => schoolYears.find((year) => year.id === yearId) ?? null, [schoolYears, yearId]);
  const isPastYear = currentYear !== null && yearId !== currentYear.id;
  const isStaffTab = tab === PeopleTab.Staff;

  const staffEntries = useMemo(
    () => filterPeople(entries, { isStaffTab: true, yearId, needsConsentOnly: false }),
    [entries, yearId],
  );
  const studentEntries = useMemo(
    () => filterPeople(entries, { isStaffTab: false, yearId, needsConsentOnly: false }),
    [entries, yearId],
  );
  const visibleEntries = useMemo(
    () => filterPeople(entries, { isStaffTab, yearId, needsConsentOnly: !isStaffTab && needsConsentOnly }),
    [entries, isStaffTab, yearId, needsConsentOnly],
  );
  const needsConsentCount = useMemo(
    () => studentEntries.filter((entry) => needsConsent(entry.person)).length,
    [studentEntries],
  );
  const editEntry = useMemo(() => entries.find((entry) => entry.person.id === editId) ?? null, [entries, editId]);

  const isReorderDisabled = !isStaffTab && (isPastYear || needsConsentOnly);

  // A new person opens in the modal straight away so the name and photo are filled in one go.
  const onAddPersonHandler = useCallback(() => {
    const personId = createRow({
      tableName: PEOPLE_TABLE,
      initialValues: {
        category: isStaffTab ? PersonCategory.Staff : PersonCategory.Student,
        role: isStaffTab ? PersonRole.Teacher : PersonRole.Prefect,
        fullName: "",
        gender: PersonGender.Unspecified,
        showOnSite: true,
        sortOrder: activePeople.length,
        ...(isStaffTab ? { division: PersonDivision.WholeSchool } : { schoolYearId: yearId }),
      },
    });
    openPerson(personId);
  }, [createRow, isStaffTab, activePeople.length, yearId, openPerson]);

  const onReorderHandler = useCallback(
    (items: Person[]) =>
      reorder({
        tableName: PEOPLE_TABLE,
        orderedIds: items.map((item) => item.id),
        currentRows: visibleEntries.map((entry) => ({ id: entry.person.id, sortOrder: entry.person.sortOrder })),
      }),
    [reorder, visibleEntries],
  );

  // A person made in this draft is deleted; a live one is archived.
  const onArchivePersonHandler = useCallback(
    (personId: string) => {
      const target = { tableName: PEOPLE_TABLE, rowId: personId };
      if (newPersonIds.has(personId)) deleteRow(target);
      else archiveRow(target);
    },
    [newPersonIds, deleteRow, archiveRow],
  );

  const onRestorePersonHandler = useCallback(
    (personId: string) => restoreRow({ tableName: PEOPLE_TABLE, rowId: personId }),
    [restoreRow],
  );

  const onDeletePersonHandler = useCallback(
    (personId: string) => deleteRow({ tableName: PEOPLE_TABLE, rowId: personId }),
    [deleteRow],
  );

  return {
    isLoading: isLoadingPeople || isLoadingYears,
    tab,
    isStaffTab,
    yearId,
    selectedYear,
    schoolYears,
    isPastYear,
    needsConsentOnly,
    staffCount: staffEntries.length,
    studentCount: studentEntries.length,
    needsConsentCount,
    visibleEntries,
    activePeople,
    newPersonIds,
    editEntry,
    editId,
    focus,
    isReorderDisabled,
    onTabChangeHandler: setTab,
    onYearChangeHandler: setYear,
    onNeedsConsentChangeHandler: setNeedsConsentOnly,
    onOpenPersonHandler: openPerson,
    onClosePersonHandler: closePerson,
    onAddPersonHandler,
    onReorderHandler,
    onArchivePersonHandler,
    onRestorePersonHandler,
    onDeletePersonHandler,
  };
};
