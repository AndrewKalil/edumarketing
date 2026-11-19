import { Link } from "react-router-dom";

import { BREADCRUMB_ARIA_LABEL } from "./Breadcrumb.constants";
import { useBreadcrumb } from "./Breadcrumb.hooks";
import styles from "./Breadcrumb.module.scss";

export const Breadcrumb = () => {
  const { sectionPath, sectionLabel, currentLabel, hasParentCrumb, titleAdornment } = useBreadcrumb();

  return (
    <nav aria-label={BREADCRUMB_ARIA_LABEL} className={styles.crumbs}>
      {hasParentCrumb && sectionPath ? (
        <>
          <Link to={sectionPath} className={styles.parent}>
            {sectionLabel}
          </Link>
          <span className={styles.separator} aria-hidden>
            /
          </span>
        </>
      ) : null}
      <b className={styles.current}>{currentLabel}</b>
      {titleAdornment ? <span className={styles.adornment}>{titleAdornment}</span> : null}
    </nav>
  );
};
