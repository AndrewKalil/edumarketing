import type { ReactNode } from "react";

export interface LockBannerProps {
  type: "info" | "warning";
  title: ReactNode;
  action?: ReactNode;
}

export interface GetOtherLockTitleOptions {
  holderName: string | null;
  minutesLeft: number | null;
}
