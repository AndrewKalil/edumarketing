import { formatRelative, formatShortDate } from "@edumarketing/domain";
import { Tag } from "antd";
import { Link } from "react-router-dom";

import { AnnouncementStatusBadge } from "~components";

import { ANNOUNCEMENTS_PAGE_COPY } from "../AnnouncementsPage.constants";
import type { AnnouncementRowProps } from "./AnnouncementRow.types";

// One announcement: title (with Pinned and Changed markers), status, visible dates, last update.
export const AnnouncementRow = (props: AnnouncementRowProps) => {
  const { entry, timezone, now } = props;
  const { announcement, status, hasPendingChanges } = entry;
  const { id, title, isPinned, publishAt, expiresAt, updatedAt } = announcement;

  return (
    <tr>
      <td>
        <Link to={id}>{title || ANNOUNCEMENTS_PAGE_COPY.untitled}</Link>
        {isPinned && <Tag>{ANNOUNCEMENTS_PAGE_COPY.pinned}</Tag>}
        {hasPendingChanges && <Tag color="gold">{ANNOUNCEMENTS_PAGE_COPY.changed}</Tag>}
      </td>
      <td>
        <AnnouncementStatusBadge status={status} />
      </td>
      <td>
        {formatShortDate(publishAt, timezone)}
        {expiresAt && ` to ${formatShortDate(expiresAt, timezone)}`}
      </td>
      <td>{formatRelative(updatedAt, { now, timezone })}</td>
    </tr>
  );
};
