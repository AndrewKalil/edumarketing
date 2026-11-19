import { Alert } from "antd";

import type { LockBannerProps } from "./LockBanner.types";

// Announced politely (role="status"): the page content stays usable below it.
export const LockBanner = (props: LockBannerProps) => {
  const { type, title, action } = props;

  return <Alert className="mb-4" type={type} title={title} action={action} showIcon role="status" />;
};
