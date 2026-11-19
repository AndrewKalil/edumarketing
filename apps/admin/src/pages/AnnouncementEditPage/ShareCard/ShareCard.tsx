import { Button } from "antd";

import { CardSection } from "~components";

import { SHARE_CARD_COPY } from "./ShareCard.constants";
import { useShareCard } from "./ShareCard.hooks";
import type { ShareCardProps } from "./ShareCard.types";

// Facebook sharing only makes sense once the announcement is live on the website.
export const ShareCard = (props: ShareCardProps) => {
  const { isShareable, isPopupBlocked, copyStatus, onShareHandler, onCopyHandler } = useShareCard(props);

  return (
    <CardSection title={SHARE_CARD_COPY.title}>
      <div className="flex flex-col items-start gap-2">
        <Button disabled={!isShareable} onClick={onShareHandler}>
          {SHARE_CARD_COPY.facebook}
        </Button>
        {!isShareable && <p className="m-0 text-sm text-[color:var(--color-muted)]">{SHARE_CARD_COPY.disabledReason}</p>}
        {isPopupBlocked && (
          <div role="alert" className="flex flex-col items-start gap-2">
            <p className="m-0 text-sm">{SHARE_CARD_COPY.popupBlocked}</p>
            <Button onClick={onCopyHandler}>{SHARE_CARD_COPY.copyLink}</Button>
          </div>
        )}
        {copyStatus && <p role="status" className="m-0 text-sm">{copyStatus}</p>}
      </div>
    </CardSection>
  );
};
