import { createElement, useMemo } from "react";
import { Tag } from "antd";

import { AddButton, BoardPage, PageLoader, StickyBar } from "~components";
import { useSetPageTitle, useSetTitleBadge } from "~hooks";

import { HonourDialog } from "./HonourDialog";
import { HonourFilters } from "./HonourFilters";
import { HonoursEmptyState } from "./HonoursEmptyState";
import { HONOURS_COPY } from "./HonoursSection.constants";
import { useHonoursSection } from "./HonoursSection.hooks";
import { HonourYearGroup } from "./HonourYearGroup";

// Every athletics honour, grouped by year. Everything autosaves into my draft.
export const HonoursSection = () => {
  useSetPageTitle(HONOURS_COPY.title);
  const {
    isLoading,
    isReadOnly,
    isFiltering,
    isArchivedOnly,
    liveCount,
    hasAny,
    allHonours,
    isCreating,
    editHonour,
    isNewHonour,
    groups,
    search,
    statusFilter,
    statusOptions,
    onSearchChangeHandler,
    onStatusChangeHandler,
    onAddHandler,
    onOpenHandler,
    onCloseHandler,
    onCreateHandler,
    onReorderHandler,
    onArchiveHandler,
    onRestoreHandler,
    onDeleteHandler,
  } = useHonoursSection();

  const countBadge = useMemo(() => createElement(Tag, null, liveCount), [liveCount]);
  useSetTitleBadge(countBadge);

  if (isLoading) return <PageLoader label={HONOURS_COPY.loading} />;

  return (
    <BoardPage actions={<AddButton label={HONOURS_COPY.addHonour} onClick={onAddHandler} isDisabled={isReadOnly} />}>
      <div className="flex min-w-0 flex-col gap-4">
        {hasAny && (
          <StickyBar>
            <HonourFilters
              search={search}
              statusFilter={statusFilter}
              statusOptions={statusOptions}
              onSearchChange={onSearchChangeHandler}
              onStatusChange={onStatusChangeHandler}
            />
          </StickyBar>
        )}
        <section className="flex min-w-0 flex-col gap-4 rounded-2xl bg-[color:var(--color-white)] p-4 md:p-5">
          {!hasAny ? (
            <HonoursEmptyState isReadOnly={isReadOnly} onAdd={onAddHandler} />
          ) : groups.length === 0 ? (
            <p className="m-0 py-6 text-center text-sm text-[color:var(--color-muted)]">{HONOURS_COPY.noMatches}</p>
          ) : (
            <div className="flex flex-col gap-6">
              {groups.map((group) => (
                <HonourYearGroup
                  key={group.yearLabel}
                  yearLabel={group.yearLabel}
                  entries={group.items}
                  isReadOnly={isReadOnly}
                  isDragDisabled={isFiltering}
                  isArchivedView={isArchivedOnly}
                  onOpen={onOpenHandler}
                  onArchive={onArchiveHandler}
                  onRestore={onRestoreHandler}
                  onReorder={onReorderHandler}
                />
              ))}
            </div>
          )}
          <p className="m-0 text-sm text-[color:var(--color-muted)]">{HONOURS_COPY.description}</p>
        </section>
      </div>
      <HonourDialog
        entry={editHonour}
        honours={allHonours}
        isNewHonour={isNewHonour}
        isCreating={isCreating}
        onCreate={onCreateHandler}
        onClose={onCloseHandler}
        onArchive={onArchiveHandler}
        onRestore={onRestoreHandler}
        onDelete={onDeleteHandler}
      />
    </BoardPage>
  );
};
