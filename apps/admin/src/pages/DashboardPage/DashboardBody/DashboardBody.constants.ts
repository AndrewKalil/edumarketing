import { DashboardVariant } from "@edumarketing/domain";
import type { ComponentType } from "react";

import { CoachDashboard } from "../CoachDashboard";
import { EditorDashboard } from "../EditorDashboard";
import { SchoolAdminDashboard } from "../SchoolAdminDashboard";
import { SectionTilesDashboard } from "../SectionTilesDashboard";
import type { DashboardBodyProps } from "./DashboardBody.types";

// Record over the enum: adding a variant without a component fails to compile.
export const DASHBOARD_COMPONENTS: Record<DashboardVariant, ComponentType<DashboardBodyProps>> = {
  [DashboardVariant.SchoolAdmin]: SchoolAdminDashboard,
  [DashboardVariant.Editor]: EditorDashboard,
  [DashboardVariant.Coach]: CoachDashboard,
  [DashboardVariant.SectionTiles]: SectionTilesDashboard,
};
