import { useQuery } from "@tanstack/react-query";

import { MEDIA_QUERY_KEYS, getMediaById, getMediaPublicUrl } from "~services";

import type { DivisionAvatarProps } from "./DivisionAvatar.types";

export const useDivisionAvatar = (props: Pick<DivisionAvatarProps, "imageMediaId">) => {
  const { imageMediaId } = props;

  const { data: media = null } = useQuery({
    queryKey: MEDIA_QUERY_KEYS.byId(imageMediaId ?? ""),
    queryFn: () => (imageMediaId === null ? null : getMediaById(imageMediaId)),
    enabled: imageMediaId !== null,
    refetchOnWindowFocus: false,
  });

  return { imageUrl: media === null ? null : getMediaPublicUrl(media.bucket, media.path) };
};
