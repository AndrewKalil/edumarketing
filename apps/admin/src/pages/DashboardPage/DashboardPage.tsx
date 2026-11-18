import { useTenant } from "@kalortech/shared-components";

import { PageHeader } from "~components";
import { useSetPageTitle } from "~hooks";

import { DashboardBody } from "./DashboardBody";
import { DASHBOARD_TITLE } from "./DashboardPage.constants";
import { useDashboard } from "./DashboardPage.hooks";

export const DashboardPage = () => {
  const { tenant } = useTenant();
  const dashboard = useDashboard();
  useSetPageTitle(DASHBOARD_TITLE);

  return (
    <div className="flex flex-col gap-4">
      <PageHeader title={tenant?.name ?? DASHBOARD_TITLE} />
      <DashboardBody {...dashboard} />
    </div>
  );
};
