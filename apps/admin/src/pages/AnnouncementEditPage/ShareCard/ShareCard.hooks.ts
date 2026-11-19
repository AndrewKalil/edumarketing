import { useCallback, useState } from "react";

import { WEB_URL } from "~constants";
import { AnnouncementDisplayStatus } from "~services";

import {
  FACEBOOK_POPUP_FEATURES,
  FACEBOOK_SHARER_URL,
  PUBLIC_ANNOUNCEMENT_PATH,
  SHARE_CARD_COPY,
} from "./ShareCard.constants";
import type { ShareCardProps } from "./ShareCard.types";

export const useShareCard = (options: ShareCardProps) => {
  const { slug, status } = options;
  const [isPopupBlocked, setIsPopupBlocked] = useState(false);
  const [hasCopied, setHasCopied] = useState(false);
  const publicUrl = `${WEB_URL}${PUBLIC_ANNOUNCEMENT_PATH}${slug}`;
  const isShareable = status === AnnouncementDisplayStatus.Live;

  const onShareHandler = useCallback(() => {
    const popup = window.open(`${FACEBOOK_SHARER_URL}${encodeURIComponent(publicUrl)}`, "_blank", FACEBOOK_POPUP_FEATURES);
    setIsPopupBlocked(popup === null);
  }, [publicUrl]);

  const onCopyHandler = useCallback(async () => {
    await navigator.clipboard.writeText(publicUrl);
    setHasCopied(true);
  }, [publicUrl]);

  return {
    isShareable,
    isPopupBlocked,
    hasCopied,
    copyStatus: hasCopied ? SHARE_CARD_COPY.copied : null,
    onShareHandler,
    onCopyHandler,
  };
};
