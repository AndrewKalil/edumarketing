import { useCallback } from "react";
import { formatRelative, formatShortDate } from "@edumarketing/domain";
import { Tag } from "antd";
import { ChevronRight } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

import { AnnouncementStatusBadge } from "~components";

import { ANNOUNCEMENTS_PAGE_COPY } from "../AnnouncementsPage.constants";
import type { AnnouncementRowProps } from "./AnnouncementRow.types";

const CHEVRON_SIZE = 14;

// One announcement: title (with Pinned and Changed markers), status, visible dates, last update.
export const AnnouncementRow = (props: AnnouncementRowProps) => {
  const { entry, timezone, now } = props;
  const { announcement, status, hasPendingChanges } = entry;
  const { id, title, isPinned, publishAt, expiresAt, updatedAt } = announcement;
  const navigate = useNavigate();
  const { search } = useLocation();

  const onRowClickHandler = useCallback(() => navigate({ pathname: id, search }), [navigate, id, search]);

  return (
    <tr onClick={onRowClickHandler}>
      <td>
        <span className="font-medium">{title || ANNOUNCEMENTS_PAGE_COPY.untitled}</span>
        {isPinned && <Tag className="ml-2">{ANNOUNCEMENTS_PAGE_COPY.pinned}</Tag>}
        {hasPendingChanges && <Tag className="ml-2" color="gold">{ANNOUNCEMENTS_PAGE_COPY.changed}</Tag>}
      </td>
      <td>
        <AnnouncementStatusBadge status={status} />
      </td>
      <td>
        {formatShortDate(publishAt, timezone)}
        {expiresAt && ` to ${formatShortDate(expiresAt, timezone)}`}
      </td>
      <td>{formatRelative(updatedAt, { now, timezone })}</td>
      <td className="w-6 text-[color:var(--color-muted)]">
        <ChevronRight size={CHEVRON_SIZE} />
      </td>
    </tr>
  );
};
