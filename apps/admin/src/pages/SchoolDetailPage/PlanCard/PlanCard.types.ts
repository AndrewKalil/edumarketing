import type { SchoolPlan } from "~services";

export interface PlanCardProps {
  plan: SchoolPlan;
  isSaving: boolean;
  onChangePlan: (plan: SchoolPlan) => void;
}
