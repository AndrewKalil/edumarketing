import { useCallback, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import type { KeyboardEvent, MouseEvent } from "react";

import { AcademicsSearchParam } from "~constants";
import { useIsHydrated } from "~hooks";

import { TAB_SELECTOR } from "./CourseMaterials.constants";
import { getNextTabIndex } from "./CourseMaterials.utils";
import type { MaterialsTab } from "../CoursePage.types";

// The selected grade lives in ?grade=, so a link from a grade filter opens on that grade.
// The pre-rendered page starts on the first tab.
export const useMaterialTabs = (tabs: MaterialsTab[]) => {
  const isHydrated = useIsHydrated();
  const [searchParams, setSearchParams] = useSearchParams();
  const tabListRef = useRef<HTMLDivElement>(null);
  const gradeId = isHydrated ? searchParams.get(AcademicsSearchParam.Grade) : null;
  const selectedIndex = Math.max(0, tabs.findIndex(({ grade }) => grade.id === gradeId));

  const selectGrade = useCallback(
    (id: string) =>
      setSearchParams(
        (previous) => {
          const next = new URLSearchParams(previous);
          next.set(AcademicsSearchParam.Grade, id);
          return next;
        },
        { replace: true, preventScrollReset: true },
      ),
    [setSearchParams],
  );

  const onTabClickHandler = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => selectGrade(event.currentTarget.value),
    [selectGrade],
  );

  const onTabKeyDownHandler = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      const nextIndex = getNextTabIndex({ key: event.key, index: selectedIndex, count: tabs.length });
      if (nextIndex === null) return;
      event.preventDefault();
      selectGrade(tabs[nextIndex].grade.id);
      tabListRef.current?.querySelectorAll<HTMLButtonElement>(TAB_SELECTOR)[nextIndex]?.focus();
    },
    [selectGrade, selectedIndex, tabs],
  );

  return { selectedIndex, tabListRef, onTabClickHandler, onTabKeyDownHandler };
};
