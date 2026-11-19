import { useDraftStatus, useEditLock } from "~providers";

import { getBannerKey } from "./DraftBanners.utils";

export const useDraftBanners = () => {
  const { lockState } = useEditLock();
  const { draftStatus } = useDraftStatus();

  return { bannerKey: getBannerKey({ lockState, draftStatus }) };
};
