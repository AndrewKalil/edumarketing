import { useCallback, useEffect, useMemo, useState } from "react";
import { DocumentType } from "@edumarketing/domain";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";

import { DocumentSort } from "~constants";
import {
  useAnnouncementOverlay,
  useCurrentSchool,
  useDocumentOverlay,
  useDocumentModalParams,
  useDocumentUploadFlow,
  useMediaCleanup,
  usePermissions,
} from "~hooks";
import { DASHBOARD_QUERY_KEYS, SCHOOL_YEARS_QUERY_KEYS, getSchoolYears, getStorageUsage } from "~services";
import { getCreatableDocumentTypes, getStorageBreakdown, groupDocumentsByType } from "~utils";

import {
  ALL_TYPES,
  ALL_YEARS,
  ARCHIVED_ON,
  COLLAPSED_SEPARATOR,
  DOCUMENT_ARCHIVED_PARAM,
  DOCUMENT_COLLAPSED_PARAM,
  DOCUMENT_SEARCH_PARAM,
  DOCUMENT_SORT_PARAM,
  DOCUMENT_TYPE_PARAM,
  DOCUMENT_YEAR_PARAM,
} from "./DocumentsPage.constants";

const parseType = (value: string | null): DocumentType | null =>
  Object.values(DocumentType).find((type) => type === value) ?? null;

// Filters, sort and collapsed groups live in the URL so a link or a reload keeps the view.
export const useDocumentsPage = () => {
  const { entries, isLoading } = useDocumentOverlay();
  const { entries: announcementEntries } = useAnnouncementOverlay();
  const { school } = useCurrentSchool();
  const { membership, can } = usePermissions();
  const { openEdit } = useDocumentModalParams();
  const {
    isUploadOpen,
    onUploadOpenHandler,
    onUploadCloseHandler,
    onDroppedHandler,
    uploads,
    onRetryUploadHandler,
  } = useDocumentUploadFlow();
  const [searchParams, setSearchParams] = useSearchParams();
  const [now] = useState(() => new Date());
  const schoolId = school?.id ?? "";
  const runMediaCleanup = useMediaCleanup();

  // Picks up files left from a publish that was interrupted, or made on another device.
  useEffect(() => {
    void runMediaCleanup();
  }, [runMediaCleanup]);

  const { data: schoolYears = [] } = useQuery({
    queryKey: SCHOOL_YEARS_QUERY_KEYS.list(schoolId),
    queryFn: () => getSchoolYears(schoolId),
    enabled: schoolId !== "",
    refetchOnWindowFocus: false,
  });
  const isSchoolAdmin = can.publish();
  const { data: storage = null } = useQuery({
    queryKey: DASHBOARD_QUERY_KEYS.storage(schoolId),
    queryFn: () => getStorageUsage(schoolId),
    enabled: schoolId !== "" && isSchoolAdmin,
    refetchOnWindowFocus: false,
  });

  const currentYearId = schoolYears.find((year) => year.isCurrent)?.id ?? ALL_YEARS;
  const typeFilter = parseType(searchParams.get(DOCUMENT_TYPE_PARAM));
  const yearFilter = searchParams.get(DOCUMENT_YEAR_PARAM) ?? currentYearId;
  const search = searchParams.get(DOCUMENT_SEARCH_PARAM) ?? "";
  const sort = searchParams.get(DOCUMENT_SORT_PARAM) === DocumentSort.Size ? DocumentSort.Size : DocumentSort.Name;
  const showArchived = searchParams.get(DOCUMENT_ARCHIVED_PARAM) === ARCHIVED_ON;
  const collapsedTypes = useMemo(
    () => (searchParams.get(DOCUMENT_COLLAPSED_PARAM) ?? "").split(COLLAPSED_SEPARATOR).filter(Boolean),
    [searchParams],
  );

  const creatableTypes = useMemo(() => getCreatableDocumentTypes(membership), [membership]);
  const canUpload = creatableTypes.length > 0;
  const yearLabels = useMemo(() => Object.fromEntries(schoolYears.map((year) => [year.id, year.label])), [schoolYears]);

  const usedByCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    announcementEntries.forEach((entry) => {
      const { announcement } = entry;
      if (announcement.documentId !== null && announcement.archivedAt === null) {
        counts[announcement.documentId] = (counts[announcement.documentId] ?? 0) + 1;
      }
    });
    return counts;
  }, [announcementEntries]);

  const filteredEntries = useMemo(() => {
    const query = search.trim().toLowerCase();
    return entries.filter((entry) => {
      const { document } = entry;
      if (!showArchived && document.archivedAt !== null) return false;
      if (typeFilter !== null && (document.type ?? DocumentType.Other) !== typeFilter) return false;
      if (yearFilter !== ALL_YEARS && document.schoolYearId !== null && document.schoolYearId !== yearFilter) return false;
      return query === "" || document.name.toLowerCase().includes(query);
    });
  }, [entries, showArchived, typeFilter, yearFilter, search]);

  const groups = useMemo(
    () => groupDocumentsByType(filteredEntries, { isBySize: sort === DocumentSort.Size }),
    [filteredEntries, sort],
  );

  const segments = useMemo(
    () => (storage ? getStorageBreakdown({ entries, bytesUsed: storage.bytesUsed }) : []),
    [entries, storage],
  );

  const setParam = useCallback(
    (name: string, value: string | null) =>
      setSearchParams(
        (previous) => {
          const next = new URLSearchParams(previous);
          if (value === null || value === "") next.delete(name);
          else next.set(name, value);
          return next;
        },
        { replace: true },
      ),
    [setSearchParams],
  );

  const onSearchChangeHandler = useCallback((value: string) => setParam(DOCUMENT_SEARCH_PARAM, value), [setParam]);
  const onTypeChangeHandler = useCallback(
    (value: string) => setParam(DOCUMENT_TYPE_PARAM, value === ALL_TYPES ? null : value),
    [setParam],
  );
  const onYearChangeHandler = useCallback((value: string) => setParam(DOCUMENT_YEAR_PARAM, value), [setParam]);
  const onSortChangeHandler = useCallback(
    (value: string | number) => setParam(DOCUMENT_SORT_PARAM, value === DocumentSort.Size ? DocumentSort.Size : null),
    [setParam],
  );
  const onShowArchivedChangeHandler = useCallback(
    (isChecked: boolean) => setParam(DOCUMENT_ARCHIVED_PARAM, isChecked ? ARCHIVED_ON : null),
    [setParam],
  );

  const onToggleGroupHandler = useCallback(
    (type: DocumentType) => {
      const next = collapsedTypes.includes(type) ? collapsedTypes.filter((item) => item !== type) : [...collapsedTypes, type];
      setParam(DOCUMENT_COLLAPSED_PARAM, next.join(COLLAPSED_SEPARATOR));
    },
    [collapsedTypes, setParam],
  );

  // Clicking a storage segment shows that type, biggest files first.
  const onSegmentSelectHandler = useCallback(
    (type: DocumentType) =>
      setSearchParams(
        (previous) => {
          const next = new URLSearchParams(previous);
          next.set(DOCUMENT_TYPE_PARAM, type);
          next.set(DOCUMENT_SORT_PARAM, DocumentSort.Size);
          return next;
        },
        { replace: true },
      ),
    [setSearchParams],
  );

  return {
    isLoading,
    groups,
    count: filteredEntries.length,
    totalCount: entries.length,
    schoolYears,
    yearLabels,
    usedByCounts,
    storage,
    segments,
    isSchoolAdmin,
    canUpload,
    isUploadOpen,
    currentYearId,
    typeFilter,
    yearFilter,
    search,
    sort,
    showArchived,
    collapsedTypes,
    now,
    onSearchChangeHandler,
    onTypeChangeHandler,
    onYearChangeHandler,
    onSortChangeHandler,
    onShowArchivedChangeHandler,
    onToggleGroupHandler,
    onSegmentSelectHandler,
    onUploadOpenHandler,
    onUploadCloseHandler,
    onDroppedHandler,
    uploads,
    onRetryUploadHandler,
    onOpenDocumentHandler: openEdit,
  };
};
