import type { DraftStatus } from "@edumarketing/domain";

export interface GetBannerKeyOptions {
  draftStatus: DraftStatus | null;
  reviewNote: string | null;
}
