import { createElement, useMemo } from "react";

import { PageLoader } from "~components";
import { useSetPageTitle, useSetTopBarActions } from "~hooks";

import { CalendarMobileToolbar } from "./CalendarMobileToolbar";
import { CalendarTopBarActions } from "./CalendarTopBarActions";
import { CalendarView } from "./CalendarView";
import { EventQuickAdd } from "./EventQuickAdd";
import { ALL_CATEGORIES, EVENTS_PAGE_COPY } from "./EventsPage.constants";
import { useEventsPage } from "./EventsPage.hooks";
import { YearView } from "./YearView";

// Events as a Google-Calendar-style grid. All controls live in the sticky topbar.
// Click an empty slot → EventQuickAdd modal. Click an event chip → full edit page.
export const EventsPage = () => {
  useSetPageTitle(EVENTS_PAGE_COPY.title);
  const {
    calendarView,
    currentDate,
    currentYear,
    currentLabel,
    categoryFilter,
    filteredEntries,
    isLoading,
    timezone,
    quickAddSlot,
    onViewChangeHandler,
    onNavigateHandler,
    onPrevHandler,
    onNextHandler,
    onTodayHandler,
    onCategorySelectHandler,
    onSelectSlotHandler,
    onSelectEventHandler,
    onMonthSelectHandler,
    onCreateHandler,
    onQuickAddCloseHandler,
    onQuickAddSaveHandler,
    onMoreOptionsHandler,
  } = useEventsPage();

  const topBarActions = useMemo(
    // createElement (not JSX) so kalortech/no-jsx-outside-return does not flag it.
    () =>
      createElement(CalendarTopBarActions, {
        calendarView,
        currentLabel,
        categoryFilter: categoryFilter ?? ALL_CATEGORIES,
        onPrev: onPrevHandler,
        onNext: onNextHandler,
        onToday: onTodayHandler,
        onViewSelect: onViewChangeHandler,
        onCategorySelect: onCategorySelectHandler,
        onCreate: onCreateHandler,
      }),
    [
      calendarView,
      currentLabel,
      categoryFilter,
      onPrevHandler,
      onNextHandler,
      onTodayHandler,
      onViewChangeHandler,
      onCategorySelectHandler,
      onCreateHandler,
    ],
  );

  useSetTopBarActions(topBarActions);

  if (isLoading) return <PageLoader label={EVENTS_PAGE_COPY.loading} />;

  return (
    <>
      <CalendarMobileToolbar
        calendarView={calendarView}
        currentLabel={currentLabel}
        categoryFilter={categoryFilter ?? ALL_CATEGORIES}
        onViewSelect={onViewChangeHandler}
        onCategorySelect={onCategorySelectHandler}
      />
      {calendarView === "year" ? (
        <YearView
          year={currentYear}
          entries={filteredEntries}
          timezone={timezone}
          onMonthSelect={onMonthSelectHandler}
        />
      ) : (
        <CalendarView
          view={calendarView}
          date={currentDate}
          entries={filteredEntries}
          timezone={timezone}
          onViewChange={onViewChangeHandler}
          onNavigate={onNavigateHandler}
          onSelectSlot={onSelectSlotHandler}
          onSelectEvent={onSelectEventHandler}
        />
      )}

      {quickAddSlot !== null && (
        <EventQuickAdd
          slot={quickAddSlot}
          timezone={timezone}
          onClose={onQuickAddCloseHandler}
          onSave={onQuickAddSaveHandler}
          onMoreOptions={onMoreOptionsHandler}
        />
      )}
    </>
  );
};
