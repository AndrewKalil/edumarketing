import { useDraftStatus } from "~providers";

import { getBannerKey } from "./DraftBanners.utils";

export const useDraftBanners = () => {
  const { draftStatus, reviewNote } = useDraftStatus();

  return { bannerKey: getBannerKey({ draftStatus, reviewNote }) };
};
