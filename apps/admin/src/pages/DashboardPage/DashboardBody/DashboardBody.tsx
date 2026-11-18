import { DASHBOARD_COMPONENTS } from "./DashboardBody.constants";
import type { DashboardBodyProps } from "./DashboardBody.types";

// The cards of one dashboard variant. Variants are chosen by getDashboardVariant in @edumarketing/domain.
export const DashboardBody = (props: DashboardBodyProps) => {
  const { variant } = props;
  const Variant = DASHBOARD_COMPONENTS[variant];

  return <Variant {...props} />;
};
