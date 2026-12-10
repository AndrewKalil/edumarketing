import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { searchCategoryIcons } from "@edumarketing/domain";
import type { ChangeEvent, KeyboardEvent } from "react";

import { ICON_PANEL_CELL_SELECTOR, ICON_PANEL_SEARCH_SELECTOR } from "./IconPanel.constants";
import type { IconPanelProps } from "./IconPanel.types";

export const useIconPanel = (props: IconPanelProps) => {
  const { onPick, onClose } = props;
  const panelRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");

  const results = useMemo(() => searchCategoryIcons(query), [query]);

  // The panel mounts only while open, so mounting is "the picker just opened".
  useEffect(() => {
    panelRef.current?.querySelector<HTMLInputElement>(ICON_PANEL_SEARCH_SELECTOR)?.focus();
  }, []);

  const onQueryChangeHandler = useCallback((event: ChangeEvent<HTMLInputElement>) => setQuery(event.target.value), []);

  const onClearHandler = useCallback(() => onPick(null), [onPick]);

  const onPanelKeyDownHandler = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
      }
    },
    [onClose],
  );

  const onSearchKeyDownHandler = useCallback((event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowDown") {
      return;
    }
    event.preventDefault();
    panelRef.current?.querySelector<HTMLButtonElement>(ICON_PANEL_CELL_SELECTOR)?.focus();
  }, []);

  return {
    panelRef,
    query,
    results,
    onQueryChangeHandler,
    onClearHandler,
    onPanelKeyDownHandler,
    onSearchKeyDownHandler,
  };
};
