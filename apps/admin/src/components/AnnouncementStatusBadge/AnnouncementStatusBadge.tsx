import { Tag } from "antd";

import { ANNOUNCEMENT_STATUS_BADGES } from "./AnnouncementStatusBadge.constants";
import type { AnnouncementStatusBadgeProps } from "./AnnouncementStatusBadge.types";

export const AnnouncementStatusBadge = (props: AnnouncementStatusBadgeProps) => {
  const { status } = props;
  const { label, color } = ANNOUNCEMENT_STATUS_BADGES[status];

  return <Tag color={color}>{label}</Tag>;
};
