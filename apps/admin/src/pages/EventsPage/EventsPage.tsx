import { FormControlLabel, Select } from "@kalortech/shared-components";
import { Button, Empty, Segmented, Spin } from "antd";

import { ListPage } from "~components";
import { useSetPageTitle } from "~hooks";

import { EventsMonthGroup } from "./EventsMonthGroup";
import { ALL_CATEGORIES, EVENT_CATEGORY_OPTIONS, EVENT_TAB_OPTIONS, EVENTS_PAGE_COPY } from "./EventsPage.constants";
import { useEventsPage } from "./EventsPage.hooks";

// List of events: tab and category in the URL, grouped by month (design 10).
export const EventsPage = () => {
  useSetPageTitle(EVENTS_PAGE_COPY.title);
  const { tab, category, groups, eventCount, isLoading, timezone, onTabChangeHandler, onCategoryChangeHandler, onCreateHandler } =
    useEventsPage();

  if (isLoading) return <Spin aria-label={EVENTS_PAGE_COPY.loading} />;

  return (
    <ListPage
      title={EVENTS_PAGE_COPY.title}
      count={eventCount}
      primaryAction={
        <Button type="primary" onClick={onCreateHandler}>
          {EVENTS_PAGE_COPY.create}
        </Button>
      }
      filters={
        <>
          <Segmented
            aria-label={EVENTS_PAGE_COPY.tabsLabel}
            options={EVENT_TAB_OPTIONS}
            value={tab}
            onChange={onTabChangeHandler}
          />
          <FormControlLabel label={EVENTS_PAGE_COPY.categoryFilterLabel} name="category">
            <Select
              id="category"
              name="category"
              value={category ?? ALL_CATEGORIES}
              options={EVENT_CATEGORY_OPTIONS}
              onChange={onCategoryChangeHandler}
            />
          </FormControlLabel>
        </>
      }
    >
      {eventCount === 0 && (
        <Empty description={category === null ? EVENTS_PAGE_COPY.emptyByTab[tab] : EVENTS_PAGE_COPY.emptyForCategory} />
      )}
      {groups.map((group) => (
        <EventsMonthGroup key={group.key} group={group} timezone={timezone} />
      ))}
    </ListPage>
  );
};
