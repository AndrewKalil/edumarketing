import { formatDateTime } from "@kalortech/shared-logic";
import { Skeleton } from "antd";

import { useCurrentSchool } from "~hooks";

import { DashboardCard } from "../DashboardCard";
import { ACTIVITY_ACTION_LABELS, RECENT_ACTIVITY_EMPTY, RECENT_ACTIVITY_TITLE } from "./RecentActivity.constants";
import { useRecentActivity } from "./RecentActivity.hooks";

export const RecentActivity = () => {
  const { school } = useCurrentSchool();
  const { data: entries, isLoading } = useRecentActivity(school?.id ?? null);

  return (
    <DashboardCard title={RECENT_ACTIVITY_TITLE}>
      {isLoading ? <Skeleton active paragraph={{ rows: 3 }} title={false} /> : null}
      {entries && entries.length === 0 ? (
        <p className="m-0 text-sm text-[color:var(--color-muted)]">{RECENT_ACTIVITY_EMPTY}</p>
      ) : null}
      {entries && entries.length > 0 ? (
        <ul className="m-0 flex list-none flex-col p-0">
          {entries.map((entry) => (
            <li
              key={entry.id}
              className="flex items-start justify-between gap-3 border-b border-[color:var(--color-line)] py-2.5 last:border-0"
            >
              <span className="text-sm text-[color:var(--color-ink)]">
                {entry.summary ?? `${ACTIVITY_ACTION_LABELS[entry.action]} ${entry.section ?? "content"}`}
              </span>
              <span className="shrink-0 text-xs text-[color:var(--color-muted)]">{formatDateTime(entry.createdAt)}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </DashboardCard>
  );
};
