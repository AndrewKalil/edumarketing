import { Outlet } from "react-router-dom";

import { useSectionLayout } from "./hooks";
import styles from "./SectionLayout.module.scss";
import { SectionMenu } from "./SectionMenu";
import { SectionSheet } from "./SectionSheet";
import type { SectionLayoutProps } from "./SectionLayout.types";

// The open section on the left, the section menu on the right (a bottom sheet on phones).
export const SectionLayout = (props: SectionLayoutProps) => {
  const { items: allItems, menuLabel, rootSegment, badgeCounts } = props;
  const { items, activeSection, isSheetOpen, onCloseSheetHandler } = useSectionLayout({ items: allItems, rootSegment });

  return (
    <div className={styles.layout}>
      <div className={styles.content}>
        <Outlet />
      </div>
      <SectionMenu items={items} activeSection={activeSection} menuLabel={menuLabel}
        badgeCounts={badgeCounts}
        className={styles.menu}
      />
      <SectionSheet
        items={items}
        activeSection={activeSection}
        menuLabel={menuLabel}
        badgeCounts={badgeCounts}
        isOpen={isSheetOpen}
        onClose={onCloseSheetHandler}
      />
    </div>
  );
};
