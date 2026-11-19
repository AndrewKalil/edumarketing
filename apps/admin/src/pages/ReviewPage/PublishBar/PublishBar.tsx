import { Button } from "antd";

import { DisabledReason } from "~components";

import { PUBLISH_BAR_COPY } from "./PublishBar.constants";
import styles from "./PublishBar.module.scss";
import type { PublishBarProps } from "./PublishBar.types";

// Sticky at the bottom: how many changes are selected, then Check + Publish (admins) or Submit (others).
// A reviewing admin also gets Send back and Discard, which do not depend on the selection.
export const PublishBar = (props: PublishBarProps) => {
  const {
    summary,
    publishLabel,
    canPublish,
    blockedReason,
    isChecking,
    isPublishing,
    isLifecyclePending,
    onValidate,
    onPublish,
    onSubmit,
    onSendBack,
    onDiscard,
  } = props;

  return (
    <div className={styles.bar}>
      <span className={styles.summary}>{summary}</span>
      <div className={styles.actions}>
        {onSendBack ? (
          <Button disabled={isLifecyclePending} onClick={onSendBack}>
            {PUBLISH_BAR_COPY.sendBack}
          </Button>
        ) : null}
        {onDiscard ? (
          <Button danger disabled={isLifecyclePending} onClick={onDiscard}>
            {PUBLISH_BAR_COPY.discard}
          </Button>
        ) : null}
        <DisabledReason reason={blockedReason ?? undefined}>
          <div className={styles.actions}>
            {canPublish ? (
              <Button disabled={blockedReason !== null} loading={isChecking} onClick={onValidate}>
                {PUBLISH_BAR_COPY.check}
              </Button>
            ) : null}
            {canPublish ? (
              <Button type="primary" disabled={blockedReason !== null} loading={isPublishing} onClick={onPublish}>
                {publishLabel}
              </Button>
            ) : (
              <Button type="primary" disabled={blockedReason !== null || !onSubmit} onClick={onSubmit}>
                {PUBLISH_BAR_COPY.submit}
              </Button>
            )}
          </div>
        </DisabledReason>
      </div>
    </div>
  );
};
