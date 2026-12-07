import { usePageTitle } from "@kalortech/shared-components";
import { Button } from "antd";
import { Menu } from "lucide-react";

import { useTopBarActions } from "~hooks";

import { PLATFORM_OPEN_MENU_LABEL, PLATFORM_TOP_BAR_ICON_SIZE } from "./PlatformTopBar.constants";
import styles from "./PlatformTopBar.module.scss";
import type { PlatformTopBarProps } from "./PlatformTopBar.types";

// Title on the left, the page's primary actions on the right: the same model as the school top bar.
export const PlatformTopBar = (props: PlatformTopBarProps) => {
  const { onOpenMenu } = props;
  const { pageTitle, titleAdornment } = usePageTitle();
  const { topBarActions } = useTopBarActions();

  return (
    <header className={styles.bar}>
      <Button
        type="text"
        className={styles.menuButton}
        aria-label={PLATFORM_OPEN_MENU_LABEL}
        icon={<Menu size={PLATFORM_TOP_BAR_ICON_SIZE} />}
        onClick={onOpenMenu}
      />
      <b className={styles.title}>{pageTitle}</b>
      {titleAdornment ? <span className={styles.adornment}>{titleAdornment}</span> : null}
      <div className={styles.actions}>{topBarActions}</div>
    </header>
  );
};
