import { createElement, useMemo } from "react";
import { Tag } from "antd";

import { AddButton, BoardPage, PageLoader, StickyBar } from "~components";
import { useSetPageTitle, useSetTitleBadge } from "~hooks";

import { AchievementDialog } from "./AchievementDialog";
import { AchievementFilters } from "./AchievementFilters";
import { AchievementsEmptyState } from "./AchievementsEmptyState";
import { ACHIEVEMENTS_COPY } from "./AchievementsSection.constants";
import { useAchievementsSection } from "./AchievementsSection.hooks";
import { AchievementYearGroup } from "./AchievementYearGroup";

// Every academic achievement, grouped by year. Everything autosaves into my draft.
export const AchievementsSection = () => {
  useSetPageTitle(ACHIEVEMENTS_COPY.title);
  const {
    isLoading,
    isReadOnly,
    isFiltering,
    isArchivedOnly,
    liveCount,
    hasAny,
    allAchievements,
    isCreating,
    editAchievement,
    isNewAchievement,
    groups,
    search,
    statusFilter,
    statusOptions,
    onSearchChangeHandler,
    onStatusChangeHandler,
    onAddHandler,
    onOpenHandler,
    onCreateHandler,
    onCloseHandler,
    onReorderHandler,
    onArchiveHandler,
    onRestoreHandler,
    onDeleteHandler,
  } = useAchievementsSection();

  const countBadge = useMemo(() => createElement(Tag, null, liveCount), [liveCount]);
  useSetTitleBadge(countBadge);

  if (isLoading) return <PageLoader label={ACHIEVEMENTS_COPY.loading} />;

  return (
    <BoardPage
      actions={<AddButton label={ACHIEVEMENTS_COPY.addAchievement} onClick={onAddHandler} isDisabled={isReadOnly} />}
    >
      <div className="flex min-w-0 flex-col gap-4">
        {hasAny && (
          <StickyBar>
            <AchievementFilters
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
            <AchievementsEmptyState isReadOnly={isReadOnly} onAdd={onAddHandler} />
          ) : groups.length === 0 ? (
            <p className="m-0 py-6 text-center text-sm text-[color:var(--color-muted)]">{ACHIEVEMENTS_COPY.noMatches}</p>
          ) : (
            <div className="flex flex-col gap-6">
              {groups.map((group) => (
                <AchievementYearGroup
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
          <p className="m-0 text-sm text-[color:var(--color-muted)]">{ACHIEVEMENTS_COPY.description}</p>
        </section>
      </div>
      <AchievementDialog
        entry={editAchievement}
        achievements={allAchievements}
        isNewAchievement={isNewAchievement}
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
