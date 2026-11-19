import { DraftStatus } from "@edumarketing/domain";

import { LockState } from "~providers";

import { BannerKey } from "./DraftBanners.constants";
import type { GetBannerKeyOptions } from "./DraftBanners.types";

// Priority: lock held by someone else > my own lock. A submitted or conflicted draft shows no editing banner.
export const getBannerKey = (options: GetBannerKeyOptions): BannerKey | null => {
  const { lockState, draftStatus } = options;
  if (draftStatus === DraftStatus.Submitted || draftStatus === DraftStatus.Conflicted) return null;
  if (lockState === LockState.Other) return BannerKey.Other;
  if (lockState === LockState.Mine) return BannerKey.Mine;
  return null;
};
