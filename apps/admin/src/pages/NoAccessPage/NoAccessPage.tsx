import { Button } from "antd";
import { Lock } from "lucide-react";

import { AuthCard } from "~components";
import { useSession } from "~providers";
import { AUTH_COPY } from "~services";

import styles from "./NoAccessPage.module.scss";

export const NoAccessPage = () => {
  const { user, onSignOutHandler } = useSession();

  return (
    <AuthCard>
      <div className={styles.root}>
        <div className={styles.iconWrapper}>
          <Lock size={20} />
        </div>
        <h2 className={styles.title}>{AUTH_COPY.noAccessTitle}</h2>
        <p>{AUTH_COPY.noAccessBody(user?.email ?? "")}</p>
        <Button onClick={onSignOutHandler}>{AUTH_COPY.signOut}</Button>
      </div>
    </AuthCard>
  );
};
