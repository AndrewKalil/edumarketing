import { Button, Empty, Segmented, Spin } from "antd";

import { ListPage } from "~components";
import { useSetPageTitle } from "~hooks";

import { AnnouncementRow } from "./AnnouncementRow";
import {
  ANNOUNCEMENT_FILTER_OPTIONS,
  ANNOUNCEMENTS_PAGE_COPY,
} from "./AnnouncementsPage.constants";
import { useAnnouncementsPage } from "./AnnouncementsPage.hooks";

// List of announcements: filters in the URL, newest first with pinned on top (design 08).
export const AnnouncementsPage = () => {
  useSetPageTitle(ANNOUNCEMENTS_PAGE_COPY.title);
  const { filter, filteredEntries, isLoading, timezone, now, onFilterChangeHandler, onCreateHandler } =
    useAnnouncementsPage();

  if (isLoading) return <Spin aria-label={ANNOUNCEMENTS_PAGE_COPY.loading} />;

  return (
    <ListPage
      title={ANNOUNCEMENTS_PAGE_COPY.title}
      count={filteredEntries.length}
      primaryAction={
        <Button type="primary" onClick={onCreateHandler}>
          {ANNOUNCEMENTS_PAGE_COPY.create}
        </Button>
      }
      filters={
        <Segmented
          aria-label="Filter announcements"
          options={ANNOUNCEMENT_FILTER_OPTIONS}
          value={filter}
          onChange={onFilterChangeHandler}
        />
      }
    >
      {filteredEntries.length === 0 && <Empty description={ANNOUNCEMENTS_PAGE_COPY.emptyByFilter[filter]} />}
      {filteredEntries.length > 0 && (
        <table className="w-full border-collapse text-left">
          <thead>
            <tr>
              <th scope="col">{ANNOUNCEMENTS_PAGE_COPY.columns.title}</th>
              <th scope="col">{ANNOUNCEMENTS_PAGE_COPY.columns.status}</th>
              <th scope="col">{ANNOUNCEMENTS_PAGE_COPY.columns.visible}</th>
              <th scope="col">{ANNOUNCEMENTS_PAGE_COPY.columns.updated}</th>
            </tr>
          </thead>
          <tbody>
            {filteredEntries.map((entry) => (
              <AnnouncementRow key={entry.announcement.id} entry={entry} timezone={timezone} now={now} />
            ))}
          </tbody>
        </table>
      )}
    </ListPage>
  );
};
