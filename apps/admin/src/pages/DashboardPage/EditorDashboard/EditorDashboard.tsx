import { QuickActions } from "../QuickActions";
import { RecentActivity } from "../RecentActivity";
import type { DashboardBodyProps } from "../DashboardBody/DashboardBody.types";

export const EditorDashboard = (props: DashboardBodyProps) => {
  const { quickActionSections } = props;

  return (
    <>
      <QuickActions sections={quickActionSections} />
      <RecentActivity />
    </>
  );
};
