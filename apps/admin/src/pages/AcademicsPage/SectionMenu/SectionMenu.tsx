import cn from "classnames";

import { ACADEMICS_PAGE_COPY } from "../AcademicsPage.constants";
import { SectionLink, SectionLinkSize } from "../SectionLink";
import styles from "./SectionMenu.module.scss";
import type { SectionMenuProps } from "./SectionMenu.types";

// The desktop section menu, on the right of the content.
export const SectionMenu = (props: SectionMenuProps) => {
  const { items, activeSection, className } = props;

  return (
    <nav aria-label={ACADEMICS_PAGE_COPY.menuLabel} className={cn(styles.menu, className)}>
      {items.map((item) => (
        <SectionLink
          key={item.section}
          item={item}
          isActive={item.section === activeSection}
          size={SectionLinkSize.Menu}
        />
      ))}
    </nav>
  );
};
