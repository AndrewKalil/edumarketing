import { useMemo } from "react";
import { TenantProvider } from "@kalortech/shared-components";

import { useCurrentSchoolQuery } from "~hooks";
import { toTenantConfig } from "~services";

import type { SchoolTenantProviderProps } from "./SchoolTenantProvider.types";

// Tenant = school. The app owns the fetch; the shared provider only injects the value.
export const SchoolTenantProvider = (props: SchoolTenantProviderProps) => {
  const { schoolSlug, children } = props;
  const { data: school, isLoading } = useCurrentSchoolQuery(schoolSlug);

  const tenant = useMemo(() => (school ? toTenantConfig(school) : null), [school]);

  return (
    <TenantProvider tenant={tenant} isLoading={isLoading}>
      {children}
    </TenantProvider>
  );
};
