import { useEffect } from "react";
import { PageTitleProvider } from "@kalortech/shared-components";
import { Outlet, useParams } from "react-router-dom";

import { AppShell } from "~components";
import { SCHOOL_SLUG_PARAM } from "~constants";
import { useMembershipsQuery } from "~hooks";
import { ForbiddenPage } from "~pages";
import { DraftProvider, MembershipProvider, SchoolTenantProvider, SchoolThemeProvider, TopBarActionsProvider, useSession } from "~providers";
import { saveRememberedSchool } from "~utils";

// Guards /s/:schoolSlug/*: a slug the user cannot reach is Forbidden; otherwise the
// school becomes the current tenant, is remembered for next time, and every screen renders inside the shell.
export const SchoolRoute = () => {
  const params = useParams();
  const schoolSlug = params[SCHOOL_SLUG_PARAM] ?? "";
  const { user } = useSession();
  const { schoolAccesses } = useMembershipsQuery();

  const schoolAccess = schoolAccesses.find((access) => access.school.slug === schoolSlug);
  const userId = user?.id;
  const hasAccess = schoolAccess !== undefined;

  useEffect(() => {
    if (userId && hasAccess) saveRememberedSchool(userId, schoolSlug);
  }, [userId, hasAccess, schoolSlug]);

  if (!schoolAccess) return <ForbiddenPage />;

  return (
    <SchoolTenantProvider schoolSlug={schoolSlug}>
      <SchoolThemeProvider>
        <MembershipProvider membership={schoolAccess.membership}>
          <PageTitleProvider>
            <TopBarActionsProvider>
              <DraftProvider>
                <AppShell>
                  <Outlet />
                </AppShell>
              </DraftProvider>
            </TopBarActionsProvider>
          </PageTitleProvider>
        </MembershipProvider>
      </SchoolThemeProvider>
    </SchoolTenantProvider>
  );
};
