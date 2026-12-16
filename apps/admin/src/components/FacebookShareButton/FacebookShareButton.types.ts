import type { TooltipProps } from "antd";

import type { UseFacebookShareOptions } from "~hooks";

export interface FacebookShareButtonProps extends UseFacebookShareOptions {
  iconSize: number;
  placement?: TooltipProps["placement"];
}
