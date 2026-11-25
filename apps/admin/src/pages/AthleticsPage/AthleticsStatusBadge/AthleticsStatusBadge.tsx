import { Tag } from "antd";

import { ATHLETICS_STATUS_BADGES } from "../AthleticsPage.constants";
import type { AthleticsStatusBadgeProps } from "./AthleticsStatusBadge.types";

// Published is plain text; only states that need attention get a tag.
export const AthleticsStatusBadge = (props: AthleticsStatusBadgeProps) => {
  const { status } = props;
  const { label, color } = ATHLETICS_STATUS_BADGES[status];

  if (color === null) return <span className="text-sm text-[color:var(--color-muted)]">{label}</span>;
  return <Tag color={color}>{label}</Tag>;
};
