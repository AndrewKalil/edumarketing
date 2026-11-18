import { Button } from "antd";
import { Mail } from "lucide-react";

import { AUTH_COPY } from "~services";

import styles from "./MagicLinkSent.module.scss";
import type { MagicLinkSentProps } from "./MagicLinkSent.types";

export const MagicLinkSent = (props: MagicLinkSentProps) => {
  const { email, onUseDifferentEmail } = props;

  return (
    <div className={styles.root}>
      <div className={styles.iconWrapper}>
        <Mail size={20} />
      </div>
      <h2 className={styles.title}>{AUTH_COPY.checkEmailTitle}</h2>
      <p>
        We sent a sign-in link to <strong>{email}</strong>. {AUTH_COPY.linkExpiry}
      </p>
      <Button type="link" onClick={onUseDifferentEmail}>
        {AUTH_COPY.useDifferentEmail}
      </Button>
    </div>
  );
};
