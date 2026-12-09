import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";

import { useOverlayRows } from "~providers";
import { MEDIA_QUERY_KEYS, MEDIA_TABLE, getMediaByIds } from "~services";
import type { Media } from "~services";

const NO_MEDIA: Media[] = [];

// The media rows behind the photos, with my draft edits (description, decorative) on top, keyed by media id.
export const useGalleryMedia = (mediaIds: string[]) => {
  const idsKey = mediaIds.join(",");
  const { data: liveMedia = NO_MEDIA } = useQuery({
    queryKey: [...MEDIA_QUERY_KEYS.all, "gallery", idsKey],
    queryFn: () => getMediaByIds(mediaIds),
    enabled: mediaIds.length > 0,
    refetchOnWindowFocus: false,
  });
  const overlayRows = useOverlayRows<Media>({ liveRows: liveMedia, tableName: MEDIA_TABLE, keyField: "id" });

  return useMemo(() => new Map(overlayRows.map((overlayRow) => [overlayRow.row.id, overlayRow.row])), [overlayRows]);
};
