import { useMemo } from "react";
import { useQueries } from "@tanstack/react-query";

import { MEDIA_QUERY_KEYS, getMediaById, getMediaPublicUrl } from "~services";
import type { Media, UniformOption } from "~services";

import { countOptionIssues } from "../UniformsPage.utils";
import type { UniformOptionIssues } from "../UniformsPage.types";

// What is wrong with a set of options (no photo, no description) and the photo URLs for a thumbnail strip.
// Reads the same media queries as the tiles, so nothing extra is fetched.
export const useUniformOptionIssues = (options: UniformOption[]): UniformOptionIssues => {
  const mediaIds = useMemo(
    () => options.flatMap((option) => (option.imageMediaId === null ? [] : [option.imageMediaId])),
    [options],
  );

  const mediaById = useQueries({
    queries: mediaIds.map((mediaId) => ({
      queryKey: MEDIA_QUERY_KEYS.byId(mediaId),
      queryFn: () => getMediaById(mediaId),
      refetchOnWindowFocus: false,
    })),
    combine: (results) =>
      new Map(
        results.flatMap((result, index) => (result.data ? [[mediaIds[index], result.data] as [string, Media]] : [])),
      ),
  });

  return useMemo(() => {
    const { missingPhotoCount, missingDescriptionCount, attentionCount } = countOptionIssues(options, mediaById);
    const imageUrls = options.flatMap((option) => {
      const media = option.imageMediaId === null ? undefined : mediaById.get(option.imageMediaId);
      return media ? [getMediaPublicUrl(media.bucket, media.path)] : [];
    });
    return { missingPhotoCount, missingDescriptionCount, attentionCount, imageUrls };
  }, [options, mediaById]);
};
