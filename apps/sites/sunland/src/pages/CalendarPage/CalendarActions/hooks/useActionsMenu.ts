import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";

import { CLOSE_MENU_KEY } from "../CalendarActions.constants";

export const useActionsMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const onToggleHandler = useCallback(() => setIsOpen((current) => !current), []);
  const onCloseHandler = useCallback(() => setIsOpen(false), []);
  const onKeyDownHandler = useCallback(
    (event: KeyboardEvent) => {
      if (!isOpen || event.key !== CLOSE_MENU_KEY) return;
      setIsOpen(false);
      toggleRef.current?.focus();
    },
    [isOpen],
  );

  // A press anywhere else closes the menu.
  useEffect(() => {
    if (!isOpen) return undefined;
    const onOutsidePressHandler = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    document.addEventListener("pointerdown", onOutsidePressHandler);
    return () => document.removeEventListener("pointerdown", onOutsidePressHandler);
  }, [isOpen]);

  return { isOpen, rootRef, toggleRef, onToggleHandler, onCloseHandler, onKeyDownHandler };
};
