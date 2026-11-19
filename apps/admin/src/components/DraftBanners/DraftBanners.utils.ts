import { DraftStatus } from "@edumarketing/domain";

import { BannerKey } from "./DraftBanners.constants";
import type { GetBannerKeyOptions } from "./DraftBanners.types";

// Priority: clash > waiting for approval > sent back with a note.
// Lock state (Mine/Other) is owned by LockIndicator in the topbar — no longer shown as a banner.
export const getBannerKey = (options: GetBannerKeyOptions): BannerKey | null => {
  const { draftStatus, reviewNote } = options;
  if (draftStatus === DraftStatus.Conflicted) return BannerKey.Conflicted;
  if (draftStatus === DraftStatus.Submitted) return BannerKey.Submitted;
  if (draftStatus === DraftStatus.Open && reviewNote) return BannerKey.SentBack;
  return null;
};
