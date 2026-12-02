import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import type { FocusEvent, KeyboardEvent, PointerEvent } from "react";

import { DropdownKey, MOUSE_POINTER, POINTER_LEAVE_DELAY_MS } from "./DropdownPanel.constants";
import { getNextLinkIndex } from "./DropdownPanel.utils";

export const useDropdown = () => {
  const { key: locationKey } = useLocation();
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const containerRef = useRef<HTMLLIElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLUListElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const isHoveredRef = useRef(false);
  // Navigating closes the panel.
  const isOpen = openedAt === locationKey;

  const open = useCallback(() => {
    clearTimeout(closeTimerRef.current);
    setOpenedAt(locationKey);
  }, [locationKey]);

  const close = useCallback(() => {
    clearTimeout(closeTimerRef.current);
    setOpenedAt(null);
  }, []);

  const onPointerEnterHandler = useCallback(
    (event: PointerEvent) => {
      if (event.pointerType !== MOUSE_POINTER) return;
      isHoveredRef.current = true;
      open();
    },
    [open],
  );

  const onPointerLeaveHandler = useCallback(
    (event: PointerEvent) => {
      if (event.pointerType !== MOUSE_POINTER) return;
      isHoveredRef.current = false;
      closeTimerRef.current = setTimeout(close, POINTER_LEAVE_DELAY_MS);
    },
    [close],
  );

  // A mouse click on an item already opened by hovering keeps it open.
  const onToggleHandler = useCallback(() => {
    if (isOpen && !isHoveredRef.current) close();
    else open();
  }, [close, isOpen, open]);

  const onKeyDownHandler = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === DropdownKey.Escape) {
        close();
        triggerRef.current?.focus();
        return;
      }
      const links = Array.from(panelRef.current?.querySelectorAll("a") ?? []);
      const current = links.indexOf(document.activeElement as HTMLAnchorElement);
      const next = getNextLinkIndex(event.key, { current, count: links.length });
      if (next === null) return;
      event.preventDefault();
      if (isOpen) links[next]?.focus();
      else open();
    },
    [close, isOpen, open],
  );

  const onBlurHandler = useCallback(
    (event: FocusEvent) => {
      if (!containerRef.current?.contains(event.relatedTarget)) close();
    },
    [close],
  );

  useEffect(() => {
    if (!isOpen) return undefined;
    const onOutsidePressHandler = (event: Event) => {
      if (!containerRef.current?.contains(event.target as Node)) close();
    };
    document.addEventListener("pointerdown", onOutsidePressHandler);
    return () => document.removeEventListener("pointerdown", onOutsidePressHandler);
  }, [close, isOpen]);

  useEffect(() => () => clearTimeout(closeTimerRef.current), []);

  return {
    isOpen,
    containerRef,
    triggerRef,
    panelRef,
    onPointerEnterHandler,
    onPointerLeaveHandler,
    onToggleHandler,
    onKeyDownHandler,
    onBlurHandler,
  };
};
