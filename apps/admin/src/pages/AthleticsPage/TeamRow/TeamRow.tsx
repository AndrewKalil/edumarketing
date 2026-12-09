import { Button, Tooltip } from "antd";
import { Archive, ArchiveRestore } from "lucide-react";

import { ATHLETICS_PAGE_COPY, ATHLETICS_SMALL_ICON_SIZE } from "../AthleticsPage.constants";
import { AthleticsStatusBadge } from "../AthleticsStatusBadge";
import { TeamIssueChips } from "../TeamIssueChips";
import { TeamThumbnail, TeamThumbnailSize } from "../TeamThumbnail";
import { useTeamRow } from "./TeamRow.hooks";
import type { TeamRowProps } from "./TeamRow.types";

// One team: photo, name, groups and coach, and what still needs fixing. The whole row opens the modal; the chips
// open it on the field they name; the icon archives (or restores) without opening it.
export const TeamRow = (props: TeamRowProps) => {
  const { team } = props;
  const { displayName, isPlaceholder, meta, isArchived, onOpenHandler, onOpenIssueHandler, onArchiveHandler, onRestoreHandler } =
    useTeamRow(props);

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-lg border-0 border-b border-solid border-[color:var(--color-row-line)] bg-[color:var(--color-white)] px-3 py-2.5 transition-colors duration-100 hover:bg-[color:var(--color-tint-2)] motion-reduce:transition-none">
      <button
        type="button"
        aria-label={ATHLETICS_PAGE_COPY.editLabel(displayName)}
        className="flex min-w-0 flex-1 basis-60 cursor-pointer items-center gap-3 border-0 bg-transparent p-0 text-left"
        onClick={onOpenHandler}
      >
        <TeamThumbnail imageMediaId={team.imageMediaId} size={TeamThumbnailSize.Row} />
        <span className="flex min-w-0 flex-col">
          <span
            className={
              isPlaceholder
                ? "truncate text-base text-[color:var(--color-muted)]"
                : "truncate text-base font-semibold text-[color:var(--color-ink)]"
            }
          >
            {displayName}
          </span>
          {meta && <span className="truncate text-sm text-[color:var(--color-muted)]">{meta}</span>}
        </span>
      </button>
      <div className="flex flex-wrap items-center gap-2">
        <TeamIssueChips issues={team.issues} onOpen={onOpenIssueHandler} />
        <AthleticsStatusBadge status={team.status} />
        <Tooltip title={isArchived ? ATHLETICS_PAGE_COPY.restore : ATHLETICS_PAGE_COPY.archive}>
          <Button
            type="text"
            aria-label={`${isArchived ? ATHLETICS_PAGE_COPY.restore : ATHLETICS_PAGE_COPY.archive} ${displayName}`}
            icon={
              isArchived ? (
                <ArchiveRestore size={ATHLETICS_SMALL_ICON_SIZE} aria-hidden="true" />
              ) : (
                <Archive size={ATHLETICS_SMALL_ICON_SIZE} aria-hidden="true" />
              )
            }
            onClick={isArchived ? onRestoreHandler : onArchiveHandler}
          />
        </Tooltip>
      </div>
    </div>
  );
};
