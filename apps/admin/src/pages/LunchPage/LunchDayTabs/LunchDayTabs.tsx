import cn from "classnames";

import { LUNCH_DAY_TABS_COPY } from "./LunchDayTabs.constants";
import { useLunchDayTabs } from "./LunchDayTabs.hooks";
import { getLunchDayTabLabel } from "./LunchDayTabs.utils";
import type { LunchDayTabsProps } from "./LunchDayTabs.types";

// Phone-width day switcher: Mon to Fri, a dot on days that have items or are No lunch, today's date in bold.
export const LunchDayTabs = (props: LunchDayTabsProps) => {
  const { columns, selectedWeekday } = props;
  const { registerTabHandler, onTabClickHandler, onKeyDownHandler } = useLunchDayTabs(props);

  return (
    <div
      role="tablist"
      aria-label={LUNCH_DAY_TABS_COPY.label}
      className="flex border-0 border-b border-solid border-[color:var(--color-line)]"
      onKeyDown={onKeyDownHandler}
    >
      {columns.map((column) => {
        const { weekday, date, items, day, isToday } = column;
        const { weekday: weekdayLabel, dayOfMonth } = getLunchDayTabLabel(date);
        const isSelected = weekday === selectedWeekday;
        const hasMenu = items.length > 0 || day?.isNoLunch === true;
        return (
          <button
            key={weekday}
            ref={registerTabHandler(weekday)}
            type="button"
            role="tab"
            aria-selected={isSelected}
            tabIndex={isSelected ? 0 : -1}
            className={cn(
              "flex flex-1 cursor-pointer flex-col items-center gap-0.5 border-0 border-b-2 border-solid bg-transparent px-1 py-2 text-xs",
              isSelected
                ? "border-[color:var(--color-primary)] text-[color:var(--color-primary)]"
                : "border-transparent text-[color:var(--color-muted)]",
            )}
            data-weekday={weekday}
            onClick={onTabClickHandler}
          >
            <span>{weekdayLabel}</span>
            <span className={cn("text-sm", isToday ? "font-bold" : "font-medium")}>{dayOfMonth}</span>
            <span
              aria-hidden="true"
              className={cn("h-1.5 w-1.5 rounded-full", hasMenu ? "bg-[color:var(--color-primary)]" : "bg-transparent")}
            />
          </button>
        );
      })}
    </div>
  );
};
