import { AUTH_COPY } from "~services";

import { CREST_SIZE_PX } from "./AuthCard.constants";
import styles from "./AuthCard.module.scss";
import type { AuthCardProps } from "./AuthCard.types";

export const AuthCard = (props: AuthCardProps) => {
  const { children, schoolName, crestUrl, subtitle = AUTH_COPY.signInTitle } = props;

  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <header className={styles.header}>
          {crestUrl && (
            <img src={crestUrl} alt="" width={CREST_SIZE_PX} height={CREST_SIZE_PX} />
          )}
          {schoolName && <h1 className={styles.schoolName}>{schoolName}</h1>}
          <p className={styles.subtitle}>{subtitle}</p>
        </header>
        {children}
      </section>
    </main>
  );
};
