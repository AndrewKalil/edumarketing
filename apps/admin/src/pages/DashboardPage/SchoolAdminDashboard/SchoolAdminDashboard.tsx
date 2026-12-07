import { FirstRunChecklist } from "../FirstRunChecklist";
import { NeedsAttention } from "../NeedsAttention";
import { PlatformCard } from "../PlatformCard";
import { QuickActions } from "../QuickActions";
import { RecentActivity } from "../RecentActivity";
import type { DashboardBodyProps } from "../DashboardBody/DashboardBody.types";

// Platform admins also get the platform card, above the school's own cards.
export const SchoolAdminDashboard = (props: DashboardBodyProps) => {
  const { quickActionSections, hasPlatformCard } = props;

  return (
    <>
      {hasPlatformCard ? <PlatformCard /> : null}
      <FirstRunChecklist />
      <NeedsAttention />
      <QuickActions sections={quickActionSections} />
      <RecentActivity />
    </>
  );
};
