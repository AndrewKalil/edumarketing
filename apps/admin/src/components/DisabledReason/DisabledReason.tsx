import { Typography } from "antd";
import cn from "classnames";

import type { DisabledReasonProps } from "./DisabledReason.types";

// For actions blocked by content (design system §9.3): the control sits above a visible reason line, never a tooltip alone.
export const DisabledReason = (props: DisabledReasonProps) => {
  const { reason, isAlignedEnd = false, children } = props;

  return (
    <div className={cn("flex flex-col gap-1", isAlignedEnd ? "ml-auto items-end text-right" : "items-start")}>
      {children}
      {reason && <Typography.Text type="secondary">{reason}</Typography.Text>}
    </div>
  );
};
