import type { TenantProviderProps } from "@kalortech/shared-components";

import type { School } from "./schools.types";

// Brand tokens are passed through as stored; mapping them to an antd theme is the theming ticket's job.
export const toTenantConfig = (
  school: School,
): NonNullable<TenantProviderProps["tenant"]> => ({
  id: school.id,
  name: school.name,
  slug: school.slug,
  isActive: school.isActive,
  brandTokens: school.schoolBranding?.themeTokens,
});
