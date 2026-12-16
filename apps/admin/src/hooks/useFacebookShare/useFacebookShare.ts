import { useCallback } from "react";
import { message, Modal } from "antd";

import { WEB_URL } from "~constants";
import { AnnouncementDisplayStatus } from "~services";

import { useCurrentSchool } from "../useCurrentSchool";
import {
  FACEBOOK_POPUP_FEATURES,
  FACEBOOK_SHARE_COPY,
  FACEBOOK_SHARER_URL,
  PUBLIC_ANNOUNCEMENT_PATH,
} from "./useFacebookShare.constants";
import type { UseFacebookShareOptions } from "./useFacebookShare.types";

// Opens Facebook's share window with the post's address on the school's own website. Only a live post can be shared.
export const useFacebookShare = (options: UseFacebookShareOptions) => {
  const { slug, status } = options;
  const { school } = useCurrentSchool();
  const hostname = school?.primaryHostname;
  const isShareable = status === AnnouncementDisplayStatus.Live;

  const onShareHandler = useCallback(() => {
    const baseUrl = hostname ? `https://${hostname}` : WEB_URL;
    const postUrl = `${baseUrl}${PUBLIC_ANNOUNCEMENT_PATH}${slug}`;
    const popup = window.open(`${FACEBOOK_SHARER_URL}${encodeURIComponent(postUrl)}`, "_blank", FACEBOOK_POPUP_FEATURES);
    if (popup !== null) {
      popup.opener = null;
      return;
    }
    Modal.confirm({
      title: FACEBOOK_SHARE_COPY.blockedTitle,
      content: FACEBOOK_SHARE_COPY.blocked,
      okText: FACEBOOK_SHARE_COPY.copyLink,
      cancelText: FACEBOOK_SHARE_COPY.close,
      onOk: async () => {
        await navigator.clipboard.writeText(postUrl);
        void message.success(FACEBOOK_SHARE_COPY.copied);
      },
    });
  }, [hostname, slug]);

  return { isShareable, onShareHandler };
};
