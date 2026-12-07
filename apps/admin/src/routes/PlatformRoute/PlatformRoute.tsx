import { PageTitleProvider } from "@kalortech/shared-components";
import { Outlet } from "react-router-dom";

import { PlatformShell } from "~components";
import { useMembershipsQuery } from "~hooks";
import { ForbiddenPage } from "~pages";
import { TopBarActionsProvider } from "~providers";

// Guards /platform/*: platform admins only. School admins and editors get Forbidden, never the shell.
export const PlatformRoute = () => {
  const { isPlatformAdmin } = useMembershipsQuery();

  if (!isPlatformAdmin) return <ForbiddenPage />;

  return (
    <PageTitleProvider>
      <TopBarActionsProvider>
        <PlatformShell>
          <Outlet />
        </PlatformShell>
      </TopBarActionsProvider>
    </PageTitleProvider>
  );
};
