import { RecentActivity } from "../RecentActivity";
import { SectionTiles } from "../SectionTiles";
import type { DashboardBodyProps } from "../DashboardBody/DashboardBody.types";

export const SectionTilesDashboard = (props: DashboardBodyProps) => {
  const { allowedSections } = props;

  return (
    <>
      <SectionTiles sections={allowedSections} />
      <RecentActivity />
    </>
  );
};
