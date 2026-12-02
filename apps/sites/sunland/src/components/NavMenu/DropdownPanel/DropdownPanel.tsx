import cn from "classnames";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

import { useIsHydrated } from "~hooks";

import { useDropdown } from "./DropdownPanel.hooks";
import styles from "./DropdownPanel.module.scss";
import type { DropdownPanelProps } from "./DropdownPanel.types";

export const DropdownPanel = (props: DropdownPanelProps) => {
  const { group, isActive, isAlignedRight } = props;
  const isHydrated = useIsHydrated();
  const {
    isOpen,
    containerRef,
    triggerRef,
    panelRef,
    onPointerEnterHandler,
    onPointerLeaveHandler,
    onToggleHandler,
    onKeyDownHandler,
    onBlurHandler,
  } = useDropdown();
  const panelId = `nav-${group.id}`;
  const triggerClassName = cn(styles.trigger, (isActive || isOpen) && styles.active);

  return (
    <li
      className={styles.item}
      onBlur={onBlurHandler}
      onKeyDown={onKeyDownHandler}
      onPointerEnter={onPointerEnterHandler}
      onPointerLeave={onPointerLeaveHandler}
      ref={containerRef}
    >
      {/* Without JavaScript the group name is a plain link to the section's main page. */}
      {isHydrated ? (
        <button
          aria-controls={panelId}
          aria-expanded={isOpen}
          className={triggerClassName}
          onClick={onToggleHandler}
          ref={triggerRef}
          type="button"
        >
          {group.label}
          <ChevronDown aria-hidden="true" className={cn(styles.chevron, isOpen && styles.chevronUp)} size={12} strokeWidth={3} />
        </button>
      ) : (
        <Link className={triggerClassName} to={group.to}>
          {group.label}
          <ChevronDown aria-hidden="true" className={styles.chevron} size={12} strokeWidth={3} />
        </Link>
      )}
      <ul className={cn(styles.panel, isAlignedRight && styles.alignRight)} hidden={!isOpen} id={panelId} ref={panelRef}>
        {group.links.map((link) => (
          <li key={link.to}>
            <Link className={styles.link} to={link.to}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
};
