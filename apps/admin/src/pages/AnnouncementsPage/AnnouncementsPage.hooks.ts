import { useCallback, useMemo } from "react";
import { slugify } from "@edumarketing/domain";
import { useNavigate, useSearchParams } from "react-router-dom";

import { useAnnouncementOverlay, useAutosaveRow } from "~hooks";
import { ANNOUNCEMENTS_TABLE } from "~services";

import {
  ANNOUNCEMENT_FILTER_PARAM,
  ANNOUNCEMENT_FILTER_STATUSES,
  AnnouncementFilter,
  DEFAULT_ANNOUNCEMENT_FILTER,
} from "./AnnouncementsPage.constants";

const TEMP_SLUG_PREFIX = "untitled";
const TEMP_SLUG_SUFFIX_LENGTH = 8;

const parseFilter = (value: string | null): AnnouncementFilter =>
  Object.values(AnnouncementFilter).find((filter) => filter === value) ?? DEFAULT_ANNOUNCEMENT_FILTER;

export const useAnnouncementsPage = () => {
  const { entries, isLoading, timezone, now } = useAnnouncementOverlay();
  const { createRow } = useAutosaveRow();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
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

  // A new announcement starts as an empty row in the draft; the review screen reports what is missing at publish.
  const onCreateHandler = useCallback(() => {
    const suffix = crypto.randomUUID().slice(0, TEMP_SLUG_SUFFIX_LENGTH);
    const rowId = createRow({
      tableName: ANNOUNCEMENTS_TABLE,
      initialValues: {
        title: "",
        slug: slugify(`${TEMP_SLUG_PREFIX}-${suffix}`),
        bodyMd: "",
        publishAt: new Date().toISOString(),
      },
    });
    navigate(rowId);
  }, [createRow, navigate]);

  return { filter, filteredEntries, isLoading, timezone, now, onFilterChangeHandler, onCreateHandler };
};
