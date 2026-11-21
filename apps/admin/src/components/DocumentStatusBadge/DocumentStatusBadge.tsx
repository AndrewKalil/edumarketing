import { Tag } from "antd";

import { DOCUMENT_STATUS_BADGES } from "./DocumentStatusBadge.constants";
import type { DocumentStatusBadgeProps } from "./DocumentStatusBadge.types";

export const DocumentStatusBadge = (props: DocumentStatusBadgeProps) => {
  const { status } = props;
  const { label, color } = DOCUMENT_STATUS_BADGES[status];

  if (color === null) return <span className="text-sm text-[color:var(--color-muted)]">{label}</span>;
  return <Tag color={color}>{label}</Tag>;
};
