import cn from "classnames";

import { SectionLink, SectionLinkSize } from "../SectionLink";
import styles from "./SectionMenu.module.scss";
import type { SectionMenuProps } from "./SectionMenu.types";

// The desktop section menu, on the right of the content.
export const SectionMenu = (props: SectionMenuProps) => {
  const { items, activeSection, menuLabel, badgeCounts, className } = props;

  return (
    <nav aria-label={menuLabel} className={cn(styles.menu, className)}>
      {items.map((item) => (
        <SectionLink
          key={item.section}
          item={item}
          badgeCount={badgeCounts?.[item.section]}
          isActive={item.section === activeSection}
          size={SectionLinkSize.Menu}
        />
      ))}
    </nav>
  );
};
