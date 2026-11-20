import { useCallback } from "react";
import { useQuery } from "@tanstack/react-query";

import { MEDIA_QUERY_KEYS, getMediaById, getMediaPublicUrl } from "~services";

import type { LunchItemCardProps } from "./LunchItemCard.types";

export const useLunchItemCard = (props: LunchItemCardProps) => {
  const { item, onSelect, onDelete } = props;
  const mediaId = item.imageMediaId;

  const { data: media = null } = useQuery({
    queryKey: MEDIA_QUERY_KEYS.byId(mediaId ?? ""),
    queryFn: () => (mediaId === null ? null : getMediaById(mediaId)),
    enabled: mediaId !== null,
    refetchOnWindowFocus: false,
  });

  const onSelectHandler = useCallback(() => onSelect(item.id), [onSelect, item.id]);

  const onDeleteHandler = useCallback(() => onDelete(item.id), [onDelete, item.id]);

  return {
    imageUrl: media === null ? null : getMediaPublicUrl(media.bucket, media.path),
    onSelectHandler,
    onDeleteHandler,
  };
};
