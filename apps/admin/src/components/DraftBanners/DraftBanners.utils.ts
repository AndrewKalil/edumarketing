import { DraftStatus } from "@edumarketing/domain";

import { LockState } from "~providers";

import { BannerKey } from "./DraftBanners.constants";
import type { GetBannerKeyOptions } from "./DraftBanners.types";

// Priority: clash > waiting for approval > someone else editing > my own lock > sent back with a note.
export const getBannerKey = (options: GetBannerKeyOptions): BannerKey | null => {
  const { lockState, draftStatus, reviewNote } = options;
  if (draftStatus === DraftStatus.Conflicted) return BannerKey.Conflicted;
  if (draftStatus === DraftStatus.Submitted) return BannerKey.Submitted;
  if (lockState === LockState.Other) return BannerKey.Other;
  if (lockState === LockState.Mine) return BannerKey.Mine;
  if (draftStatus === DraftStatus.Open && reviewNote) return BannerKey.SentBack;
  return null;
};
