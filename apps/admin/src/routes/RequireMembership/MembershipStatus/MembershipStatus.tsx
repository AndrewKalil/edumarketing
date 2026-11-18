import { Button, Result, Spin } from "antd";

import { ACCESS_COPY } from "~services";

import type { MembershipStatusProps } from "./MembershipStatus.types";

// Shown while access is loading, being redirected, or failed to load.
export const MembershipStatus = (props: MembershipStatusProps) => {
  const { hasError, onRetry } = props;

  if (!hasError) return <Spin fullscreen />;

  return (
    <Result
      status="error"
      title={ACCESS_COPY.loadFailedTitle}
      extra={<Button onClick={onRetry}>{ACCESS_COPY.retry}</Button>}
    />
  );
};
