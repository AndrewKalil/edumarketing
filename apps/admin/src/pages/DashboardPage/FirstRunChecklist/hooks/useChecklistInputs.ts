import { useMemo } from "react";
import { PersonCategory, DocumentType } from "@edumarketing/domain";
import { skipToken, useQuery } from "@tanstack/react-query";

import { useCurrentSchool, useDocumentOverlay, useLunchOverlay, usePermissions, useSchoolDetails } from "~hooks";
import { useOverlayRows, useSession } from "~providers";
import {
  PEOPLE_QUERY_KEYS,
  PEOPLE_TABLE,
  SCHOOL_YEARS_QUERY_KEYS,
  SCHOOL_YEARS_TABLE,
  TERMS_QUERY_KEYS,
  TERMS_TABLE,
  USERS_QUERY_KEYS,
  getPeople,
  getSchoolYears,
  getTerms,
  listSchoolUsers,
} from "~services";
import type { Person, SchoolYear, Term } from "~services";

import { ChecklistKey } from "../FirstRunChecklist.constants";
import { getCurrentMonday } from "../FirstRunChecklist.utils";
import type { ChecklistInputs } from "../FirstRunChecklist.types";

// Stable empty lists: a fresh [] default on every render would re-run the memos below.
const NO_PEOPLE: Person[] = [];
const NO_TERMS: Term[] = [];
const NO_YEARS: SchoolYear[] = [];

// The six rules, read from live data plus my draft. `inputs` stays null until every source has answered.
export const useChecklistInputs = () => {
  const { school } = useCurrentSchool();
  const { user } = useSession();
  const { can } = usePermissions();
  const schoolId = school?.id;
  const timeZone = school?.timezone;
  const canManageUsers = can.manageUsers();

  const { details, isLoading: isDetailsLoading } = useSchoolDetails();
  const { entries: documentEntries, isLoading: isDocumentsLoading } = useDocumentOverlay();
  const { weeks, isLoading: isLunchLoading } = useLunchOverlay();

  const people = useQuery({
    queryKey: PEOPLE_QUERY_KEYS.list(schoolId ?? ""),
    queryFn: schoolId ? () => getPeople(schoolId) : skipToken,
    refetchOnWindowFocus: false,
  });
  const peopleRows = useOverlayRows<Person>({
    liveRows: people.data ?? NO_PEOPLE,
    tableName: PEOPLE_TABLE,
    keyField: "id",
  });

  const terms = useQuery({
    queryKey: TERMS_QUERY_KEYS.list(schoolId ?? ""),
    queryFn: schoolId ? () => getTerms(schoolId) : skipToken,
    refetchOnWindowFocus: false,
  });
  const termRows = useOverlayRows<Term>({
    liveRows: terms.data ?? NO_TERMS,
    tableName: TERMS_TABLE,
    keyField: "id",
  });

  const years = useQuery({
    queryKey: SCHOOL_YEARS_QUERY_KEYS.list(schoolId ?? ""),
    queryFn: schoolId ? () => getSchoolYears(schoolId) : skipToken,
    refetchOnWindowFocus: false,
  });
  const yearRows = useOverlayRows<SchoolYear>({
    liveRows: years.data ?? NO_YEARS,
    tableName: SCHOOL_YEARS_TABLE,
    keyField: "id",
  });

  // Users and invitations are not drafts: they apply at once.
  const schoolUsers = useQuery({
    queryKey: USERS_QUERY_KEYS.list(schoolId),
    queryFn: schoolId && canManageUsers ? () => listSchoolUsers(schoolId) : skipToken,
    refetchOnWindowFocus: false,
  });

  const userId = user?.id ?? null;
  const isLoading =
    !schoolId ||
    !timeZone ||
    !userId ||
    isDetailsLoading ||
    isDocumentsLoading ||
    isLunchLoading ||
    people.isLoading ||
    terms.isLoading ||
    years.isLoading ||
    schoolUsers.isLoading;

  const inputs = useMemo<ChecklistInputs | null>(() => {
    if (isLoading || !timeZone || !userId) return null;
    const currentMonday = getCurrentMonday({ now: new Date(), timeZone });
    const { address, phone, email } = details;
    return {
      [ChecklistKey.SchoolDetails]: Boolean(address) && (Boolean(phone) || Boolean(email)),
      [ChecklistKey.Theme]: yearRows.some(
        ({ row }) => row.isCurrent && row.archivedAt === null && (row.themeText ?? "").trim() !== "",
      ),
      [ChecklistKey.TermDates]: termRows.some(
        ({ row }) => row.archivedAt === null && row.startsOn !== null && row.endsOn !== null,
      ),
      [ChecklistKey.Staff]: peopleRows.some(
        ({ row }) => row.category === PersonCategory.Staff && (row.archivedAt ?? null) === null,
      ),
      [ChecklistKey.Lunch]: weeks.some((view) => view.week.weekStart === currentMonday),
      [ChecklistKey.BookLists]: documentEntries.some(
        (entry) => entry.document.type === DocumentType.BookList && entry.document.archivedAt === null,
      ),
      // Anyone besides me, or any pending invitation.
      [ChecklistKey.Team]: (schoolUsers.data ?? []).some((member) => member.userId !== userId),
    };
  }, [isLoading, timeZone, userId, details, termRows, yearRows, peopleRows, weeks, documentEntries, schoolUsers.data]);

  return { inputs, schoolId: schoolId ?? "", userId: userId ?? "" };
};
