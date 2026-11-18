import type { ReactNode } from "react";

export enum AuthNoticeTone {
  Danger = "danger",
  Warning = "warning",
}

export interface AuthNoticeProps {
  children: ReactNode;
  tone: `${AuthNoticeTone}`;
}
