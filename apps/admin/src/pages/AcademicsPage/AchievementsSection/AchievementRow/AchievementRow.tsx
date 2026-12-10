import { Button, Tooltip } from "antd";
import { Archive, ArchiveRestore, Star } from "lucide-react";

import { ListRowStatus, ListRowStatusKind } from "~components";

import { ACHIEVEMENT_EXCERPT_LENGTH, ACHIEVEMENT_ICON_SIZE, ACHIEVEMENTS_COPY } from "../AchievementsSection.constants";
import { getExcerpt } from "../AchievementsSection.utils";
import { AchievementThumbnail } from "../AchievementThumbnail";
import { useAchievementRow } from "./AchievementRow.hooks";
import type { AchievementRowProps } from "./AchievementRow.types";

// One achievement: photo, title, a short excerpt and its one exception. The row opens the achievement; Archive (or
// Restore, in the Archived view) sits beside it.
export const AchievementRow = (props: AchievementRowProps) => {
  const { entry, isReadOnly, isArchivedView, toolClassName } = props;
  const { onOpenHandler, onArchiveHandler, onRestoreHandler } = useAchievementRow(props);
  const title = entry.title.trim() || ACHIEVEMENTS_COPY.untitled;

  return (
    <div className="flex min-w-0 items-center gap-1">
      <button
        type="button"
        aria-label={ACHIEVEMENTS_COPY.openAchievement(title)}
        className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-lg border-0 bg-transparent px-1 py-2 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--color-primary)]"
        onClick={onOpenHandler}
      >
        <AchievementThumbnail imageMediaId={entry.imageMediaId} />
        <span className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-sm font-medium text-[color:var(--color-ink)]">{title}</span>
            <span className="truncate text-[13px] text-[color:var(--color-muted)]">
              {getExcerpt(entry.description, ACHIEVEMENT_EXCERPT_LENGTH)}
            </span>
          </span>
          {isArchivedView && <ListRowStatus kind={ListRowStatusKind.Hidden} label="" />}
          {!isArchivedView && entry.needsPhoto && (
            <ListRowStatus kind={ListRowStatusKind.Attention} label={ACHIEVEMENTS_COPY.needsPhoto} />
          )}
          {!isArchivedView && entry.isFeatured && !entry.needsPhoto && (
            <span className="inline-flex shrink-0 items-center gap-1 text-[13px] text-[color:var(--color-ink)]">
              <Star size={ACHIEVEMENT_ICON_SIZE - 2} aria-hidden="true" />
              {ACHIEVEMENTS_COPY.featured}
            </span>
          )}
        </span>
      </button>
      {!isReadOnly && !isArchivedView && (
        <Tooltip title={ACHIEVEMENTS_COPY.archive}>
          <Button
            type="text"
            aria-label={ACHIEVEMENTS_COPY.archiveAchievement(title)}
            icon={<Archive size={ACHIEVEMENT_ICON_SIZE} aria-hidden="true" />}
            className={toolClassName}
            onClick={onArchiveHandler}
          />
        </Tooltip>
      )}
      {!isReadOnly && isArchivedView && (
        <Tooltip title={ACHIEVEMENTS_COPY.restore}>
          <Button
            type="text"
            aria-label={ACHIEVEMENTS_COPY.restoreAchievement(title)}
            icon={<ArchiveRestore size={ACHIEVEMENT_ICON_SIZE} aria-hidden="true" />}
            className={toolClassName}
            onClick={onRestoreHandler}
          />
        </Tooltip>
      )}
    </div>
  );
};
