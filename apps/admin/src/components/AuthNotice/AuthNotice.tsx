import { Alert } from "antd";

import {
  NOTICE_ALERT_TYPES,
  NOTICE_ICON_SIZE_PX,
  NOTICE_ICONS,
} from "./AuthNotice.constants";
import type { AuthNoticeProps } from "./AuthNotice.types";

export const AuthNotice = (props: AuthNoticeProps) => {
  const { children, tone } = props;
  const Icon = NOTICE_ICONS[tone];

  return (
    <Alert
      className="mb-4"
      type={NOTICE_ALERT_TYPES[tone]}
      icon={<Icon size={NOTICE_ICON_SIZE_PX} />}
      title={children}
      showIcon
      role="alert"
    />
  );
};
