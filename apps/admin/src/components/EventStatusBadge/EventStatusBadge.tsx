import { Tag } from "antd";

import { EVENT_STATUS_BADGES } from "./EventStatusBadge.constants";
import type { EventStatusBadgeProps } from "./EventStatusBadge.types";

export const EventStatusBadge = (props: EventStatusBadgeProps) => {
  const { status } = props;
  const { label, color } = EVENT_STATUS_BADGES[status];

  return <Tag color={color}>{label}</Tag>;
};
