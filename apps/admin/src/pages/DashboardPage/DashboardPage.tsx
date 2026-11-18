import { useTenant } from "@kalortech/shared-components";
import { Typography } from "antd";

import { useSetPageTitle } from "~hooks";

import { DASHBOARD_TITLE } from "./DashboardPage.constants";

// Placeholder until the dashboards ticket.
export const DashboardPage = () => {
  const { tenant } = useTenant();
  useSetPageTitle(DASHBOARD_TITLE);

  return (
    <div className="flex flex-col items-start gap-3">
      <Typography.Title level={3}>{tenant?.name}</Typography.Title>
      <Typography.Text>Setup complete.</Typography.Text>
    </div>
  );
};
