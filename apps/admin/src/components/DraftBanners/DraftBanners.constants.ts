import type { ComponentType } from "react";

import { MineLockBanner, OtherLockBanner } from "~components/LockBanner";

export enum BannerKey {
  Other = "other",
  Mine = "mine",
}

// Adding a banner is one enum key, one entry here and one rule in getBannerKey.
export const BANNER_COMPONENTS: Record<BannerKey, ComponentType> = {
  [BannerKey.Other]: OtherLockBanner,
  [BannerKey.Mine]: MineLockBanner,
};
