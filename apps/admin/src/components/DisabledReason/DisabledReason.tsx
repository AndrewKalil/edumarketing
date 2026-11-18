import { Typography } from "antd";

import type { DisabledReasonProps } from "./DisabledReason.types";

// For actions blocked by content (design system §9.3): the control sits above a visible reason line, never a tooltip alone.
export const DisabledReason = (props: DisabledReasonProps) => {
  const { reason, children } = props;

  return (
    <div className="flex flex-col items-start gap-1">
      {children}
      {reason && <Typography.Text type="secondary">{reason}</Typography.Text>}
    </div>
  );
};
