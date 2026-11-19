import type { DraftStatus } from "@edumarketing/domain";

import type { LockState } from "~providers";

export interface GetBannerKeyOptions {
  lockState: LockState;
  draftStatus: DraftStatus | null;
  reviewNote: string | null;
}
