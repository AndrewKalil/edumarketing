import { useTenant } from "@kalortech/shared-components";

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
      {tenant?.name ? (
        <p className="m-0 text-base font-medium text-[color:var(--color-ink)]">{tenant.name}</p>
      ) : null}
      <DashboardBody {...dashboard} />
    </div>
  );
};
