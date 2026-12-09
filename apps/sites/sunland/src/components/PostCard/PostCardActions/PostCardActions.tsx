import { Link2, Share2 } from "lucide-react";

import { ANNOUNCEMENTS_COPY } from "~constants/copy/announcements";

import { usePostCardActions } from "./PostCardActions.hooks";
import styles from "./PostCardActions.module.scss";
import type { PostCardActionsProps } from "./PostCardActions.types";

export const PostCardActions = (props: PostCardActionsProps) => {
  const { isCopied, onCopyHandler, onShareHandler } = usePostCardActions(props);

  return (
    <div className={styles.actions}>
      <button className={styles.button} onClick={onCopyHandler} type="button">
        <Link2 aria-hidden="true" size={18} />
        {ANNOUNCEMENTS_COPY.copyLink}
      </button>
      <button className={styles.button} onClick={onShareHandler} type="button">
        <Share2 aria-hidden="true" size={18} />
        {ANNOUNCEMENTS_COPY.share}
      </button>
      <span aria-live="polite" className={styles.status} role="status">
        {isCopied ? ANNOUNCEMENTS_COPY.linkCopied : ""}
      </span>
    </div>
  );
};
