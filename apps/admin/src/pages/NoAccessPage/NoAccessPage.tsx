import { Button } from "antd";
import { Lock } from "lucide-react";
import { Navigate } from "react-router-dom";

import { AuthCard } from "~components";
import { AppRoute } from "~constants";
import { useMembershipsQuery } from "~hooks";
import { useSession } from "~providers";
import { AUTH_COPY } from "~services";

import styles from "./NoAccessPage.module.scss";

export const NoAccessPage = () => {
  const { user, onSignOutHandler } = useSession();
  const { schoolAccesses, hasData } = useMembershipsQuery();

  // Someone who does have access (invited since, or a stale link) has no business here.
  if (hasData && schoolAccesses.length > 0) return <Navigate to={AppRoute.Root} replace />;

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
