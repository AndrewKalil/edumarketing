import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";

import { useOverlayRows } from "~providers";
import { MEDIA_QUERY_KEYS, MEDIA_TABLE, getMediaByIds } from "~services";
import type { Media } from "~services";

import { useGalleryPhotos } from "../useGalleryPhotos";
import { getPhotosNeedingDescription } from "./useGalleryPhotosNeedingDescription.utils";

const NO_MEDIA: Media[] = [];

// Titles of gallery photos (in my draft) whose image still has no description, so Review can say why publish is blocked.
export const useGalleryPhotosNeedingDescription = (): string[] => {
  const { photos } = useGalleryPhotos();
  const mediaIds = useMemo(() => photos.map((photo) => photo.imageMediaId).filter((id) => id !== ""), [photos]);
  const { data: liveMedia = NO_MEDIA } = useQuery({
    queryKey: [...MEDIA_QUERY_KEYS.all, "gallery", mediaIds.join(",")],
    queryFn: () => getMediaByIds(mediaIds),
    enabled: mediaIds.length > 0,
    refetchOnWindowFocus: false,
  });
  const overlayRows = useOverlayRows<Media>({ liveRows: liveMedia, tableName: MEDIA_TABLE, keyField: "id" });

  return useMemo(
    () => getPhotosNeedingDescription({ photos, media: overlayRows.map((overlayRow) => overlayRow.row) }),
    [photos, overlayRows],
  );
};
