import { Button } from "antd";

import { DisabledReason } from "~components";

import { PUBLISH_BAR_COPY } from "./PublishBar.constants";
import styles from "./PublishBar.module.scss";
import type { PublishBarProps } from "./PublishBar.types";

// Sticky at the bottom: how many changes are selected, a dry-run check, then Publish (admins) or Submit (others).
export const PublishBar = (props: PublishBarProps) => {
  const {
    summary,
    publishLabel,
    canPublish,
    blockedReason,
    isChecking,
    isPublishing,
    onValidate,
    onPublish,
    onSubmit,
  } = props;

  return (
    <div className={styles.bar}>
      <span className={styles.summary}>{summary}</span>
      <DisabledReason reason={blockedReason ?? undefined}>
        <div className={styles.actions}>
          <Button disabled={blockedReason !== null} loading={isChecking} onClick={onValidate}>
            {PUBLISH_BAR_COPY.check}
          </Button>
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
  );
};
