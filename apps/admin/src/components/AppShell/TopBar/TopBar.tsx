import { Button } from "antd";
import { Menu } from "lucide-react";

import { ApprovalsButton } from "./ApprovalsButton";
import { Breadcrumb } from "./Breadcrumb";
import { ReviewChangesButton } from "./ReviewChangesButton";
import { SaveStatus } from "./SaveStatus";
import { OPEN_MENU_LABEL, TOP_BAR_ICON_SIZE } from "./TopBar.constants";
import { useTopBar } from "./TopBar.hooks";
import styles from "./TopBar.module.scss";
import { TopBarActionsSlot } from "./TopBarActionsSlot";
import type { TopBarProps } from "./TopBar.types";

export const TopBar = (props: TopBarProps) => {
  const { onOpenMenu } = props;
  const { isReviewPage } = useTopBar();

  return (
    <header className={styles.bar}>
      <Button
        type="text"
        className={styles.menuButton}
        aria-label={OPEN_MENU_LABEL}
        icon={<Menu size={TOP_BAR_ICON_SIZE} />}
        onClick={onOpenMenu}
      />
      <Breadcrumb />
      <div className={styles.actions}>
        <TopBarActionsSlot />
        {isReviewPage ? null : <SaveStatus />}
        {isReviewPage ? null : <ReviewChangesButton />}
        <ApprovalsButton />
      </div>
    </header>
  );
};
