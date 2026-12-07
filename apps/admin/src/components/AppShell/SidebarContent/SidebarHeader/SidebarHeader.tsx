import { Button } from "antd";
import { X } from "lucide-react";

import { SchoolSwitcher } from "~components/SchoolSwitcher";

import { CLOSE_ICON_SIZE, SIDEBAR_HEADER_COPY } from "./SidebarHeader.constants";
import { useSidebarHeader } from "./SidebarHeader.hooks";
import styles from "./SidebarHeader.module.scss";
import type { SidebarHeaderProps } from "./SidebarHeader.types";

export const SidebarHeader = (props: SidebarHeaderProps) => {
  const { onClose } = props;
  const { shortName, crestInitial, logoUrl, onLogoErrorHandler } = useSidebarHeader();

  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        {logoUrl ? (
          <img alt="" className={styles.logo} src={logoUrl} onError={onLogoErrorHandler} />
        ) : (
          <span className={styles.crest} aria-hidden>
            {crestInitial}
          </span>
        )}
        <div className={styles.names}>
          <strong className={styles.name}>{shortName}</strong>
          <small className={styles.subtitle}>{SIDEBAR_HEADER_COPY.subtitle}</small>
        </div>
        {onClose ? (
          <Button
            type="text"
            className={styles.close}
            aria-label={SIDEBAR_HEADER_COPY.closeMenu}
            icon={<X size={CLOSE_ICON_SIZE} />}
            onClick={onClose}
          />
        ) : null}
      </div>
      <div className={styles.switcher}>
        <SchoolSwitcher />
      </div>
    </header>
  );
};
