import cn from "classnames";
import { Outlet } from "react-router-dom";

import { SectionMenu } from "../SectionMenu";
import { SectionSheet } from "../SectionSheet";
import { useAcademicsLayout } from "./AcademicsLayout.hooks";
import styles from "./AcademicsLayout.module.scss";

// Academics: the open section on the left, the section menu on the right (a bottom sheet on phones). A course's page
// takes the full width.
export const AcademicsLayout = () => {
  const { items, activeSection, isMenuHidden, isSheetOpen, onCloseSheetHandler } = useAcademicsLayout();

  return (
    <div className={cn(styles.layout, isMenuHidden && styles.fullWidth)}>
      <div className={styles.content}>
        <Outlet />
      </div>
      {!isMenuHidden && (
        <>
          <SectionMenu items={items} activeSection={activeSection} className={styles.menu} />
          <SectionSheet items={items} activeSection={activeSection} isOpen={isSheetOpen} onClose={onCloseSheetHandler} />
        </>
      )}
    </div>
  );
};
