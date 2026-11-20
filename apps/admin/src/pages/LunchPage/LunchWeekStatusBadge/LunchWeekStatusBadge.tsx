import { Tag } from "antd";

import { LUNCH_WEEK_STATUS_LABELS } from "./LunchWeekStatusBadge.constants";
import type { LunchWeekStatusBadgeProps } from "./LunchWeekStatusBadge.types";

export const LunchWeekStatusBadge = (props: LunchWeekStatusBadgeProps) => {
  const { status } = props;

  return <Tag>{LUNCH_WEEK_STATUS_LABELS[status]}</Tag>;
};
