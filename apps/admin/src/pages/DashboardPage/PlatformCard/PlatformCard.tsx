import { Skeleton } from "antd";

import { formatBytes } from "~utils";

import { DashboardCard } from "../DashboardCard";
import {
  BACKUP_LABEL,
  HEALTH_LABEL,
  PLATFORM_CARD_TITLE,
  SCHOOLS_LABEL,
  STORAGE_LABEL,
  UNKNOWN_LABEL,
} from "./PlatformCard.constants";
import { usePlatformOverview } from "./PlatformCard.hooks";

export const PlatformCard = () => {
  const { schools, plans, isLoading, isError } = usePlatformOverview();

  return (
    <DashboardCard title={PLATFORM_CARD_TITLE}>
      {isLoading ? <Skeleton active paragraph={{ rows: 3 }} title={false} /> : null}
      <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-sm">
        <dt className="text-[color:var(--color-muted)]">{SCHOOLS_LABEL}</dt>
        <dd className="m-0 text-[color:var(--color-ink)]">
          {schools && !isError
            ? `${schools.length} (${Object.entries(plans)
                .map(([plan, count]) => `${count} ${plan}`)
                .join(", ")})`
            : UNKNOWN_LABEL}
        </dd>
        <dt className="text-[color:var(--color-muted)]">{HEALTH_LABEL}</dt>
        <dd className="m-0 text-[color:var(--color-ink)]">{UNKNOWN_LABEL}</dd>
        <dt className="text-[color:var(--color-muted)]">{BACKUP_LABEL}</dt>
        <dd className="m-0 text-[color:var(--color-ink)]">{UNKNOWN_LABEL}</dd>
      </dl>
      {schools && !isError ? (
        <div className="flex flex-col gap-1">
          <h3 className="m-0 text-sm font-semibold text-[color:var(--color-ink-2)]">{STORAGE_LABEL}</h3>
          <ul className="m-0 flex list-none flex-col gap-1 p-0 text-sm">
            {schools.map((school) => (
              <li key={school.id} className="flex justify-between gap-3">
                <span className="text-[color:var(--color-ink)]">{school.name}</span>
                <span className="text-[color:var(--color-muted)]">
                  {school.storage
                    ? `${formatBytes(school.storage.bytesUsed)} / ${formatBytes(school.storage.bytesLimit)}`
                    : UNKNOWN_LABEL}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </DashboardCard>
  );
};
