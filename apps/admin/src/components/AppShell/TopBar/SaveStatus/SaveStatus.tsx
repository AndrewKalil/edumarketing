import cn from "classnames";

import { RETRY_COPY } from "./SaveStatus.constants";
import { useSaveStatus } from "./SaveStatus.hooks";
import styles from "./SaveStatus.module.scss";

export const SaveStatus = () => {
  const { label, isMuted, isError, onRetryHandler } = useSaveStatus();

  return (
    <div className={cn(styles.status, isMuted && styles.muted)} role="status" aria-live="polite">
      <span>{label}</span>
      {isError ? (
        <button type="button" className={styles.retry} onClick={onRetryHandler}>
          {RETRY_COPY}
        </button>
      ) : null}
    </div>
  );
};
