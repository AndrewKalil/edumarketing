import { useCallback, useEffect, useMemo, useRef } from "react";
import { getOverlappingTerms } from "@edumarketing/domain";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";

import { useAutosaveList, useAutosaveRow, useCurrentSchool } from "~hooks";
import { useOverlayRows } from "~providers";
import { SCHOOL_YEARS_QUERY_KEYS, TERMS_QUERY_KEYS, TERMS_TABLE, TermField, getSchoolYears, getTerms } from "~services";
import type { Term } from "~services";

import { TERM_YEAR_PARAM } from "../TermsPage.constants";
import { bySortOrder, getTermInputId, normalizeTerm } from "../TermsPage.utils";
import { useTermRemoval } from "./useTermRemoval";

export const useTermsPage = () => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";
  const isEnabled = schoolId !== "";
  const [searchParams, setSearchParams] = useSearchParams();
  const { createRow } = useAutosaveRow();
  const { reorder } = useAutosaveList();
  const focusTermIdRef = useRef<string | null>(null);

  const { data: schoolYears = [], isLoading: isLoadingYears } = useQuery({
    queryKey: SCHOOL_YEARS_QUERY_KEYS.list(schoolId),
    queryFn: () => getSchoolYears(schoolId),
    enabled: isEnabled,
    refetchOnWindowFocus: false,
  });
  const { data: liveTerms = [], isLoading: isLoadingTerms } = useQuery({
    queryKey: TERMS_QUERY_KEYS.list(schoolId),
    queryFn: () => getTerms(schoolId),
    enabled: isEnabled,
    refetchOnWindowFocus: false,
  });
  const overlayRows = useOverlayRows<Term>({ liveRows: liveTerms, tableName: TERMS_TABLE, keyField: "id" });

  // Newest year first (the service orders them), so the previous year is the next one with an earlier start.
  const years = useMemo(() => schoolYears.filter((year) => year.archivedAt === null), [schoolYears]);
  const selectedYear =
    years.find((year) => year.id === searchParams.get(TERM_YEAR_PARAM)) ??
    years.find((year) => year.isCurrent) ??
    years[0] ??
    null;
  const previousYear = selectedYear === null ? null : (years.find((year) => year.startsOn < selectedYear.startsOn) ?? null);

  const allTerms = useMemo(
    () =>
      overlayRows
        .map((overlayRow) => ({ term: normalizeTerm(overlayRow.row), isNew: overlayRow.isNew }))
        .filter((entry) => entry.term.archivedAt === null),
    [overlayRows],
  );
  const newTermIds = useMemo(() => new Set(allTerms.filter((entry) => entry.isNew).map((entry) => entry.term.id)), [allTerms]);
  const terms = useMemo(
    () => allTerms.map((entry) => entry.term).filter((term) => term.schoolYearId === selectedYear?.id).sort(bySortOrder),
    [allTerms, selectedYear],
  );
  const previousTerms = useMemo(
    () => allTerms.map((entry) => entry.term).filter((term) => term.schoolYearId === previousYear?.id).sort(bySortOrder),
    [allTerms, previousYear],
  );

  // Who overlaps whom, by term id; a warning on the rows involved, never an error.
  const overlapNames = useMemo(() => {
    const nameById = new Map(terms.map((term) => [term.id, term.name]));
    const names = new Map<string, string[]>();
    getOverlappingTerms(terms).forEach((overlap) => {
      const { firstId, secondId } = overlap;
      names.set(firstId, [...(names.get(firstId) ?? []), nameById.get(secondId) ?? ""]);
      names.set(secondId, [...(names.get(secondId) ?? []), nameById.get(firstId) ?? ""]);
    });
    return names;
  }, [terms]);

  const { onRemoveHandler } = useTermRemoval({ newTermIds });

  // A term added a moment ago gets focus in its first field once it is on screen.
  useEffect(() => {
    const termId = focusTermIdRef.current;
    if (termId === null || !terms.some((term) => term.id === termId)) return;
    focusTermIdRef.current = null;
    document.getElementById(getTermInputId(termId, TermField.Name))?.focus();
  }, [terms]);

  const onYearChangeHandler = useCallback(
    (event: { target: { value: string | null } }) => {
      const { value } = event.target;
      if (value !== null) setSearchParams({ [TERM_YEAR_PARAM]: value });
    },
    [setSearchParams],
  );

  const onAddTermHandler = useCallback(() => {
    if (selectedYear === null) return;
    focusTermIdRef.current = createRow({
      tableName: TERMS_TABLE,
      initialValues: { schoolYearId: selectedYear.id, name: "", sortOrder: terms.length },
    });
  }, [createRow, selectedYear, terms.length]);

  // Names only: the dates are left blank for the school to confirm.
  const onCopyPreviousHandler = useCallback(() => {
    if (selectedYear === null) return;
    previousTerms.forEach((term, position) => {
      createRow({
        tableName: TERMS_TABLE,
        initialValues: { schoolYearId: selectedYear.id, name: term.name, sortOrder: position },
      });
    });
  }, [createRow, selectedYear, previousTerms]);

  const onReorderHandler = useCallback(
    (items: Term[]) =>
      reorder({
        tableName: TERMS_TABLE,
        orderedIds: items.map((item) => item.id),
        currentRows: terms.map((term) => ({ id: term.id, sortOrder: term.sortOrder })),
      }),
    [reorder, terms],
  );

  return {
    isLoading: isLoadingYears || isLoadingTerms,
    years,
    selectedYear,
    previousYear,
    previousTermCount: previousTerms.length,
    terms,
    overlapNames,
    onYearChangeHandler,
    onAddTermHandler,
    onCopyPreviousHandler,
    onReorderHandler,
    onRemoveHandler,
  };
};
