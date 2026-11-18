import { Skeleton } from "antd";
import { Link } from "react-router-dom";

import { useCurrentSchool } from "~hooks";

import { DashboardCard } from "../DashboardCard";
import { NEEDS_ATTENTION_EMPTY, NEEDS_ATTENTION_PATHS, NEEDS_ATTENTION_TITLE } from "./NeedsAttention.constants";
import { useNeedsAttention } from "./NeedsAttention.hooks";

export const NeedsAttention = () => {
  const { school, getSchoolPath } = useCurrentSchool();
  const { items, isLoading } = useNeedsAttention({
    schoolId: school?.id ?? null,
    timeZone: school?.timezone ?? null,
  });

  return (
    <DashboardCard title={NEEDS_ATTENTION_TITLE}>
      {isLoading ? <Skeleton active paragraph={{ rows: 3 }} title={false} /> : null}
      {!isLoading && items.length === 0 ? (
        <p className="m-0 text-sm text-[color:var(--color-muted)]">{NEEDS_ATTENTION_EMPTY}</p>
      ) : null}
      {!isLoading && items.length > 0 ? (
        <ul className="m-0 flex list-none flex-col gap-2 p-0">
          {items.map((item) => (
            <li key={item.key}>
              <Link
                to={getSchoolPath(NEEDS_ATTENTION_PATHS[item.key])}
                className="flex items-center justify-between gap-3 rounded-md px-3 py-2 text-[color:var(--color-ink)] no-underline hover:bg-[color:var(--color-tint-hover)]"
              >
                <span>{item.label}</span>
                <span className="text-sm font-semibold text-[color:var(--color-muted)]">
                  {item.count ?? item.detail}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </DashboardCard>
  );
};
