import { useCallback, useMemo, useRef, useState } from "react";
import { CATEGORY_ICONS, DEFAULT_CATEGORY_ICON } from "@edumarketing/domain";
import { createChangeEvent } from "@kalortech/shared-logic";
import { Grid } from "antd";

import { MOBILE_SHEET_BREAKPOINT } from "./IconField.constants";
import type { IconFieldProps } from "./IconField.types";

export const useIconField = (props: IconFieldProps) => {
  const { name, value, onChange, isReadOnly } = props;
  const screens = Grid.useBreakpoint();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  const onOpenHandler = useCallback(() => {
    if (!isReadOnly) {
      setIsOpen(true);
    }
  }, [isReadOnly]);

  const onCloseHandler = useCallback(() => {
    setIsOpen(false);
    triggerRef.current?.focus();
  }, []);

  const onOpenChangeHandler = useCallback(
    (nextOpen: boolean) => {
      if (nextOpen) {
        onOpenHandler();
      } else {
        onCloseHandler();
      }
    },
    [onOpenHandler, onCloseHandler],
  );

  const onPickHandler = useCallback(
    (icon: string | null) => {
      onChange(createChangeEvent({ name, value: icon }));
      onCloseHandler();
    },
    [name, onChange, onCloseHandler],
  );

  const selectedEntry = useMemo(() => CATEGORY_ICONS.find((entry) => entry.name === value), [value]);

  return {
    triggerRef,
    isOpen,
    // Until the first measurement every breakpoint is undefined: use the popover.
    isMobile: screens[MOBILE_SHEET_BREAKPOINT] === false,
    iconName: selectedEntry?.name ?? DEFAULT_CATEGORY_ICON,
    iconLabel: selectedEntry?.label ?? null,
    onOpenHandler,
    onOpenChangeHandler,
    onCloseHandler,
    onPickHandler,
  };
};
