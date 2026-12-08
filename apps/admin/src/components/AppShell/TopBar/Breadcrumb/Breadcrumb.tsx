import cn from "classnames";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

import { BREADCRUMB_ARIA_LABEL, BREADCRUMB_MENU_ICON_SIZE } from "./Breadcrumb.constants";
import { useBreadcrumb } from "./Breadcrumb.hooks";
import styles from "./Breadcrumb.module.scss";

export const Breadcrumb = () => {
  const { sectionPath, sectionLabel, currentLabel, hasParentCrumb, titleAdornment, titleMenuHandler } = useBreadcrumb();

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
      <b className={cn(styles.current, titleMenuHandler && styles.hiddenOnPhone)}>{currentLabel}</b>
      {titleMenuHandler ? (
        <button type="button" aria-haspopup="dialog" className={styles.menuButton} onClick={titleMenuHandler}>
          <span className={styles.menuLabel}>{currentLabel}</span>
          <ChevronDown size={BREADCRUMB_MENU_ICON_SIZE} aria-hidden />
        </button>
      ) : null}
      {titleAdornment ? <span className={styles.adornment}>{titleAdornment}</span> : null}
    </nav>
  );
};
