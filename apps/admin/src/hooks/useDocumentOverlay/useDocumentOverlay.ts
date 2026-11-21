import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";

import { useOverlayRows } from "~providers";
import {
  DOCUMENTS_QUERY_KEYS,
  DOCUMENTS_TABLE,
  MEDIA_QUERY_KEYS,
  getDocuments,
  getMediaByIds,
  getMissingDocumentFields,
} from "~services";
import type { Media, SchoolDocument } from "~services";

import { useCurrentSchool } from "../useCurrentSchool";
import { normalizeDocument, toDocumentStatus } from "./useDocumentOverlay.utils";
import type { DocumentEntry, UseDocumentOverlayResult } from "./useDocumentOverlay.types";

// Stable empty lists: a fresh [] default on every render would re-run the memos below and loop the topbar.
const NO_DOCUMENTS: SchoolDocument[] = [];
const NO_MEDIA: Media[] = [];

// Live documents plus my draft: what the list, edit and picker screens show. Sizes come from the media rows.
export const useDocumentOverlay = (): UseDocumentOverlayResult => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";

  const { data: liveRows = NO_DOCUMENTS, isLoading } = useQuery({
    queryKey: DOCUMENTS_QUERY_KEYS.list(schoolId),
    queryFn: () => getDocuments(schoolId),
    enabled: schoolId !== "",
    refetchOnWindowFocus: false,
  });
  const overlayRows = useOverlayRows<SchoolDocument>({ liveRows, tableName: DOCUMENTS_TABLE, keyField: "id" });

  const mediaIds = useMemo(
    () =>
      Array.from(new Set(overlayRows.map((overlayRow) => overlayRow.row.fileMediaId).filter((id): id is string => Boolean(id)))).sort(),
    [overlayRows],
  );
  const { data: mediaRows = NO_MEDIA } = useQuery({
    queryKey: [...MEDIA_QUERY_KEYS.all, "byIds", mediaIds],
    queryFn: () => getMediaByIds(mediaIds),
    enabled: mediaIds.length > 0,
    refetchOnWindowFocus: false,
  });

  const entries = useMemo<DocumentEntry[]>(() => {
    const sizeByMediaId = new Map(mediaRows.map((media) => [media.id, media.sizeBytes]));
    return overlayRows.map((overlayRow) => {
      const { row, hasPendingChanges, isNew } = overlayRow;
      const document = normalizeDocument(row);
      const missingFields = getMissingDocumentFields(document);
      return {
        document,
        sizeBytes: sizeByMediaId.get(document.fileMediaId) ?? null,
        status: toDocumentStatus({ document, isNew, hasPendingChanges }),
        hasPendingChanges,
        isNew,
        missingFields,
        isIncomplete: missingFields.length > 0,
      };
    });
  }, [overlayRows, mediaRows]);

  return { entries, isLoading };
};
