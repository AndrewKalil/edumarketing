import cn from "classnames";
import { Link } from "react-router-dom";

import { ARIA_CURRENT_PAGE, SECTION_MENU_ICON_SIZE, SectionLinkSize } from "./SectionLink.constants";
import styles from "./SectionLink.module.scss";
import type { SectionLinkProps } from "./SectionLink.types";

// One section. The path is relative to the page's root, so it changes the section without a reload.
export const SectionLink = (props: SectionLinkProps) => {
  const { item, isActive, size, onClick } = props;
  const { section, label, icon: Icon } = item;

  return (
    <Link
      to={section}
      className={cn(styles.item, size === SectionLinkSize.Sheet && styles.sheet, isActive && styles.active)}
      aria-current={isActive ? ARIA_CURRENT_PAGE : undefined}
      onClick={onClick}
    >
      <Icon size={SECTION_MENU_ICON_SIZE} aria-hidden />
      <span>{label}</span>
    </Link>
  );
};
