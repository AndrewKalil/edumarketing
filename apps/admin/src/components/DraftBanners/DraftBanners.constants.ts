import type { ComponentType } from "react";

import { AwaitingApprovalBanner } from "~components/AwaitingApprovalBanner";
import { ConflictBanner } from "~components/ConflictBanner";
import { SentBackBanner } from "~components/SentBackBanner";

// Lock state (Free/Mine/Other) is now owned by LockIndicator in the topbar.
// Only draft-state banners remain here.
export enum BannerKey {
  Conflicted = "conflicted",
  Submitted = "submitted",
  SentBack = "sent-back",
}

export const BANNER_COMPONENTS: Record<BannerKey, ComponentType> = {
  [BannerKey.Conflicted]: ConflictBanner,
  [BannerKey.Submitted]: AwaitingApprovalBanner,
  [BannerKey.SentBack]: SentBackBanner,
};
