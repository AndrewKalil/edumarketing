import { useCallback, useEffect, useMemo, useRef } from "react";
import { useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";

import { ANNOUNCEMENT_ID_PARAM, ANNOUNCEMENT_NEW_ID, SchoolRoutePath } from "~constants";
import { useAnnouncementOverlay, useAutosaveRow, useCurrentSchool } from "~hooks";
import { ANNOUNCEMENTS_TABLE } from "~services";

import {
  ANNOUNCEMENT_FILTER_PARAM,
  ANNOUNCEMENT_FILTER_STATUSES,
  AnnouncementFilter,
  DEFAULT_ANNOUNCEMENT_FILTER,
} from "./AnnouncementsPage.constants";

const parseFilter = (value: string | null): AnnouncementFilter =>
  Object.values(AnnouncementFilter).find((filter) => filter === value) ?? DEFAULT_ANNOUNCEMENT_FILTER;

export const useAnnouncementsPage = () => {
  const { entries, isLoading, timezone, now } = useAnnouncementOverlay();
  const { createRow } = useAutosaveRow();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { search } = useLocation();
  const { getSchoolPath } = useCurrentSchool();
  const params = useParams();
  const routeId = params[ANNOUNCEMENT_ID_PARAM] ?? null;
  const isCreatingRef = useRef(false);
  const filter = parseFilter(searchParams.get(ANNOUNCEMENT_FILTER_PARAM));

  const filteredEntries = useMemo(
    () => entries.filter((entry) => ANNOUNCEMENT_FILTER_STATUSES[filter].includes(entry.status)),
    [entries, filter],
  );

  const onFilterChangeHandler = useCallback(
    (value: string | number) =>
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        next.set(ANNOUNCEMENT_FILTER_PARAM, String(value));
        return next;
      }),
    [setSearchParams],
  );

  // A new announcement is a row in the draft from the first moment, so autosave has somewhere to write.
  // It carries only the publish time; the composer drops it again if it is closed empty.
  const onCreateHandler = useCallback(() => {
    const rowId = createRow({
      tableName: ANNOUNCEMENTS_TABLE,
      initialValues: { publishAt: new Date().toISOString() },
    });
    navigate({ pathname: `${getSchoolPath(SchoolRoutePath.Announcements)}/${rowId}`, search }, { replace: routeId !== null });
  }, [createRow, navigate, getSchoolPath, search, routeId]);

  // The address /announcements/new makes the row, then swaps itself for the row's own address.
  useEffect(() => {
    if (routeId !== ANNOUNCEMENT_NEW_ID || isCreatingRef.current) return;
    isCreatingRef.current = true;
    onCreateHandler();
  }, [routeId, onCreateHandler]);

  useEffect(() => {
    if (routeId !== ANNOUNCEMENT_NEW_ID) isCreatingRef.current = false;
  }, [routeId]);

  const composerId = routeId === ANNOUNCEMENT_NEW_ID ? null : routeId;

  const onComposerCloseHandler = useCallback(
    () => navigate({ pathname: getSchoolPath(SchoolRoutePath.Announcements), search }, { replace: true }),
    [navigate, getSchoolPath, search],
  );

  return {
    filter,
    filteredEntries,
    isLoading,
    timezone,
    now,
    composerId,
    onFilterChangeHandler,
    onCreateHandler,
    onComposerCloseHandler,
  };
};
