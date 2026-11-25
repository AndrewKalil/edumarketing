import { useQuery } from "@tanstack/react-query";

import { MEDIA_QUERY_KEYS, getMediaById, getMediaPublicUrl } from "~services";

import type { PersonAvatarProps } from "./PersonAvatar.types";

export const usePersonAvatar = (props: Pick<PersonAvatarProps, "imageMediaId">) => {
  const { imageMediaId } = props;

  const { data: media = null } = useQuery({
    queryKey: MEDIA_QUERY_KEYS.byId(imageMediaId ?? ""),
    queryFn: () => (imageMediaId === null ? null : getMediaById(imageMediaId)),
    enabled: imageMediaId !== null,
    refetchOnWindowFocus: false,
  });

  return { imageUrl: media === null ? null : getMediaPublicUrl(media.bucket, media.path) };
};
