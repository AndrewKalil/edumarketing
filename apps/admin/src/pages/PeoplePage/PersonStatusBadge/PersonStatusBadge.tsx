import { Tag } from "antd";

import { PERSON_STATUS_BADGES } from "../PeoplePage.constants";
import type { PersonStatusBadgeProps } from "./PersonStatusBadge.types";

// Published shows nothing; only states that need attention get a tag.
export const PersonStatusBadge = (props: PersonStatusBadgeProps) => {
  const { status } = props;
  const { label, color } = PERSON_STATUS_BADGES[status];

  if (color === null) return null;
  return <Tag color={color}>{label}</Tag>;
};
