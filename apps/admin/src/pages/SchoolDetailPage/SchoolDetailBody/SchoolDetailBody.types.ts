import type { PlatformSchool, SchoolPlan } from "~services";

export interface SchoolDetailBodyProps {
  school: PlatformSchool;
  isPlanPending: boolean;
  isActivePending: boolean;
  onChangePlan: (plan: SchoolPlan) => void;
  onSaveHostname: (hostname: string) => Promise<void>;
  onChangeActive: (isActive: boolean) => void;
}
