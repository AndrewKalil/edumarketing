import type { DashboardVariant, SectionKey } from "@edumarketing/domain";

export interface DashboardBodyProps {
  variant: DashboardVariant;
  allowedSections: SectionKey[];
  quickActionSections: SectionKey[];
  hasPlatformCard: boolean;
}
