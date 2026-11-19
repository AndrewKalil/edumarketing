import { MediaBucket } from "@edumarketing/domain";
import { useQuery } from "@tanstack/react-query";

import { MEDIA_QUERY_KEYS, getMediaById, getMediaPublicUrl } from "~services";

import { MEDIA_VALUE_COPY, MEDIA_VALUE_THUMBNAIL_SIZE } from "./MediaValue.constants";
import type { ChangeValueProps } from "../ChangeValue.types";

// A photo as a small thumbnail, or a PDF as its file name.
export const MediaValue = (props: ChangeValueProps) => {
  const { value } = props;
  const mediaId = typeof value === "string" ? value : "";
  const { data: media = null } = useQuery({
    queryKey: MEDIA_QUERY_KEYS.byId(mediaId),
    queryFn: () => getMediaById(mediaId),
    enabled: mediaId !== "",
    refetchOnWindowFocus: false,
  });

  const isImage = media?.bucket === MediaBucket.Images;

  return (
    <>
      {media === null && <span>{MEDIA_VALUE_COPY.photo}</span>}
      {media !== null && !isImage && <span className="break-words">{media.path.split("/").pop()}</span>}
      {media !== null && isImage && (
        <img
          src={getMediaPublicUrl(media.bucket, media.path)}
          alt={media.altText ?? MEDIA_VALUE_COPY.photo}
          width={MEDIA_VALUE_THUMBNAIL_SIZE}
          height={MEDIA_VALUE_THUMBNAIL_SIZE}
          className="rounded object-cover"
        />
      )}
    </>
  );
};
