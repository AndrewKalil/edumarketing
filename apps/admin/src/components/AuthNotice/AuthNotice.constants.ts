import { Clock, TriangleAlert } from "lucide-react";

import { AuthNoticeTone } from "./AuthNotice.types";

export const NOTICE_ICONS = {
  [AuthNoticeTone.Danger]: TriangleAlert,
  [AuthNoticeTone.Warning]: Clock,
} as const;

export const NOTICE_ICON_SIZE_PX = 16;

export const NOTICE_ALERT_TYPES = {
  [AuthNoticeTone.Danger]: "error",
  [AuthNoticeTone.Warning]: "warning",
} as const;
