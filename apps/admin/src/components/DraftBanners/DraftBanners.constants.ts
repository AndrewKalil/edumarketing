import type { ComponentType } from "react";

import { AwaitingApprovalBanner } from "~components/AwaitingApprovalBanner";
import { ConflictBanner } from "~components/ConflictBanner";
import { MineLockBanner, OtherLockBanner } from "~components/LockBanner";
import { SentBackBanner } from "~components/SentBackBanner";

export enum BannerKey {
  Conflicted = "conflicted",
  Submitted = "submitted",
  Other = "other",
  Mine = "mine",
  SentBack = "sent-back",
}

// Adding a banner is one enum key, one entry here and one rule in getBannerKey.
export const BANNER_COMPONENTS: Record<BannerKey, ComponentType> = {
  [BannerKey.Conflicted]: ConflictBanner,
  [BannerKey.Submitted]: AwaitingApprovalBanner,
  [BannerKey.Other]: OtherLockBanner,
  [BannerKey.Mine]: MineLockBanner,
  [BannerKey.SentBack]: SentBackBanner,
};
