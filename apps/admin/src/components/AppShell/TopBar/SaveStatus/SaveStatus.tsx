import cn from "classnames";
import { CloudCheck } from "lucide-react";

import { RETRY_COPY, SAVE_STATUS_ICON_SIZE } from "./SaveStatus.constants";
import { useSaveStatus } from "./SaveStatus.hooks";
import styles from "./SaveStatus.module.scss";

export const SaveStatus = () => {
  const { label, isMuted, isError, onRetryHandler } = useSaveStatus();

  return (
    <div className={cn(styles.status, isMuted && styles.muted)} role="status" aria-live="polite">
      {isError || !label ? null : <CloudCheck size={SAVE_STATUS_ICON_SIZE} aria-hidden="true" />}
      <span>{label}</span>
      {isError ? (
        <button type="button" className={styles.retry} onClick={onRetryHandler}>
          {RETRY_COPY}
        </button>
      ) : null}
    </div>
  );
};
