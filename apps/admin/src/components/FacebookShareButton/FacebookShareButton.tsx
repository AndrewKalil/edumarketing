import { Button, Tooltip } from "antd";
import { Share2 } from "lucide-react";

import { useFacebookShare } from "~hooks";

import { FACEBOOK_SHARE_BUTTON_COPY } from "./FacebookShareButton.constants";
import type { FacebookShareButtonProps } from "./FacebookShareButton.types";

export const FacebookShareButton = (props: FacebookShareButtonProps) => {
  const { iconSize, placement } = props;
  const { isShareable, onShareHandler } = useFacebookShare(props);

  return (
    <Tooltip
      title={isShareable ? FACEBOOK_SHARE_BUTTON_COPY.share : FACEBOOK_SHARE_BUTTON_COPY.disabled}
      placement={placement}
    >
      <span>
        <Button
          type="text"
          disabled={!isShareable}
          aria-label={FACEBOOK_SHARE_BUTTON_COPY.share}
          icon={<Share2 size={iconSize} aria-hidden="true" />}
          onClick={onShareHandler}
        />
      </span>
    </Tooltip>
  );
};
