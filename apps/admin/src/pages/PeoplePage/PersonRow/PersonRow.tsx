import { Button, Tooltip } from "antd";
import { Archive, ArchiveRestore } from "lucide-react";
import { Link } from "react-router-dom";

import { DIVISIONS_LINK, PEOPLE_PAGE_COPY, PEOPLE_SMALL_ICON_SIZE } from "../PeoplePage.constants";
import { PersonAvatar, PersonAvatarSize } from "../PersonAvatar";
import { PersonIssueChips } from "../PersonIssueChips";
import { PersonStatusBadge } from "../PersonStatusBadge";
import { usePersonRow } from "./PersonRow.hooks";
import type { PersonRowProps } from "./PersonRow.types";

// One person: photo, name, the exact title the website shows, and what still needs fixing. The whole row opens the
// modal; the chips open it on the field they name; the icon archives (or restores) without opening it.
export const PersonRow = (props: PersonRowProps) => {
  const { entry, issues, leadsLabel } = props;
  const { person, status } = entry;
  const { displayName, metaLine, isArchived, onOpenHandler, onOpenIssueHandler, onArchiveHandler, onRestoreHandler } =
    usePersonRow(props);

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-lg border-0 border-b border-solid border-[color:var(--color-row-line)] bg-[color:var(--color-white)] px-3 py-2.5 transition-colors duration-100 hover:bg-[color:var(--color-tint-2)] motion-reduce:transition-none">
      <button
        type="button"
        aria-label={PEOPLE_PAGE_COPY.editLabel(displayName.text)}
        className="flex min-w-0 flex-1 basis-60 cursor-pointer items-center gap-3 border-0 bg-transparent p-0 text-left"
        onClick={onOpenHandler}
      >
        <PersonAvatar name={person.fullName} imageMediaId={person.imageMediaId} size={PersonAvatarSize.Row} />
        <span className="flex min-w-0 flex-col">
          <span
            className={
              displayName.isPlaceholder
                ? "truncate text-sm text-[color:var(--color-muted)]"
                : "truncate text-sm font-semibold text-[color:var(--color-ink)]"
            }
          >
            {displayName.text}
          </span>
          <span className="truncate text-sm text-[color:var(--color-muted)]">{metaLine}</span>
        </span>
      </button>
      <div className="flex flex-wrap items-center gap-2">
        {leadsLabel && (
          <Link to={DIVISIONS_LINK} className="text-sm text-[color:var(--color-primary)] hover:underline">
            {leadsLabel}
          </Link>
        )}
        <PersonIssueChips issues={issues} onOpen={onOpenIssueHandler} />
        <PersonStatusBadge status={status} />
        <Tooltip title={isArchived ? PEOPLE_PAGE_COPY.restore : PEOPLE_PAGE_COPY.archive}>
          <Button
            type="text"
            aria-label={`${isArchived ? PEOPLE_PAGE_COPY.restore : PEOPLE_PAGE_COPY.archive} ${displayName.text}`}
            icon={
              isArchived ? (
                <ArchiveRestore size={PEOPLE_SMALL_ICON_SIZE} aria-hidden="true" />
              ) : (
                <Archive size={PEOPLE_SMALL_ICON_SIZE} aria-hidden="true" />
              )
            }
            onClick={isArchived ? onRestoreHandler : onArchiveHandler}
          />
        </Tooltip>
      </div>
    </div>
  );
};
