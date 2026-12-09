import { Button, Empty, Result } from "antd";

import { ListPage, PageLoader } from "~components";
import { useSetPageTitle } from "~hooks";

import { ActivityFilters } from "./ActivityFilters";
import { ActivityList } from "./ActivityList";
import { ACTIVITY_PAGE_COPY } from "./ActivityPage.constants";
import { useActivityPage } from "./hooks";

// Read-only feed of who changed what. Row-level security already limits it to the sections the viewer may see.
export const ActivityPage = () => {
  useSetPageTitle(ACTIVITY_PAGE_COPY.title);
  const {
    timezone,
    filters,
    isFiltered,
    people,
    entries,
    actorNames,
    titles,
    isLoading,
    isError,
    hasNextPage,
    isFetchingNextPage,
    onLoadMoreHandler,
    setParam,
    clearFilters,
  } = useActivityPage();

  if (isLoading) return <PageLoader label={ACTIVITY_PAGE_COPY.loading} />;

  return (
    <ListPage
      filters={
        <ActivityFilters
          filters={filters}
          people={people}
          isFiltered={isFiltered}
          onParamChange={setParam}
          onClear={clearFilters}
        />
      }
    >
      {isError && <Result status="error" title={ACTIVITY_PAGE_COPY.loadFailed} />}
      {entries.length > 0 && (
        <ActivityList entries={entries} actorNames={actorNames} titles={titles} timezone={timezone} />
      )}
      {!isError && entries.length === 0 && (
        <Empty description={isFiltered ? ACTIVITY_PAGE_COPY.emptyFiltered : ACTIVITY_PAGE_COPY.empty} />
      )}
      {hasNextPage && (
        <div className="mt-4 flex justify-center">
          <Button loading={isFetchingNextPage} onClick={onLoadMoreHandler}>
            {ACTIVITY_PAGE_COPY.loadMore}
          </Button>
        </div>
      )}
    </ListPage>
  );
};
