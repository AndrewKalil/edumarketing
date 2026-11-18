import { useTenant } from "@kalortech/shared-components";
import { Typography } from "antd";

import { SchoolSwitcher } from "~components";

// Placeholder until the dashboards ticket. The switcher moves to the sidebar header in the app shell ticket.
export const DashboardPage = () => {
  const { tenant } = useTenant();

  return (
    <div className="flex flex-col items-start gap-3 p-4">
      <SchoolSwitcher />
      <Typography.Title level={3}>{tenant?.name}</Typography.Title>
      <Typography.Text>Setup complete.</Typography.Text>
    </div>
  );
};
