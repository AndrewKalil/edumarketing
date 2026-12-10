import { Drawer } from "antd";

import { SectionLink, SectionLinkSize } from "../SectionLink";
import styles from "./SectionSheet.module.scss";
import type { SectionSheetProps } from "./SectionSheet.types";

// The section menu on phones: a bottom sheet. antd Drawer gives the focus trap, Esc and focus return.
// Choosing a section closes it.
export const SectionSheet = (props: SectionSheetProps) => {
  const { items, activeSection, menuLabel, badgeCounts, isOpen, onClose } = props;

  return (
    <Drawer
      open={isOpen}
      placement="bottom"
      size="auto"
      closable={false}
      title={null}
      className={styles.sheet}
      onClose={onClose}
    >
      <nav aria-label={menuLabel} className={styles.list}>
        {items.map((item) => (
          <SectionLink
            key={item.section}
            item={item}
            badgeCount={badgeCounts?.[item.section]}
            isActive={item.section === activeSection}
            size={SectionLinkSize.Sheet}
            onClick={onClose}
          />
        ))}
      </nav>
    </Drawer>
  );
};
