import { Tag } from "antd";

import { PERSON_STATUS_BADGES } from "../PeoplePage.constants";
import type { PersonStatusBadgeProps } from "./PersonStatusBadge.types";

// Published is plain text; only states that need attention get a tag.
export const PersonStatusBadge = (props: PersonStatusBadgeProps) => {
  const { status } = props;
  const { label, color } = PERSON_STATUS_BADGES[status];

  if (color === null) return <span className="text-sm text-[color:var(--color-muted)]">{label}</span>;
  return <Tag color={color}>{label}</Tag>;
};
