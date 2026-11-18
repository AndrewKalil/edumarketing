import { COACH_SECTIONS } from "@edumarketing/domain";

import { QuickActions } from "../QuickActions";
import { RecentActivity } from "../RecentActivity";
import { SectionTiles } from "../SectionTiles";

// Layout shell. Teams summary and athletics events join it when the athletics tables exist.
export const CoachDashboard = () => (
  <div className="flex flex-col gap-4">
    <SectionTiles sections={COACH_SECTIONS} />
    <QuickActions sections={COACH_SECTIONS} />
    <RecentActivity />
  </div>
);
