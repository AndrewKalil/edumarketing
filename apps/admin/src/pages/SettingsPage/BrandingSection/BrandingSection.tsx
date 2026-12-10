import { PageLoader, SettingsPage } from "~components";
import { useSetPageTitle } from "~hooks";

import { BrandColoursCard } from "../BrandColoursCard";
import { useBrandColourSettings } from "../hooks";
import { SchoolLogoCard } from "../SchoolLogoCard";
import { SETTINGS_PAGE_COPY } from "../SettingsPage.constants";

export const BrandingSection = () => {
  useSetPageTitle("Branding");
  const { isBrandingLoading, branding } = useBrandColourSettings();

  if (isBrandingLoading) return <PageLoader label={SETTINGS_PAGE_COPY.loading} />;

  return (
    <SettingsPage description={SETTINGS_PAGE_COPY.description}>
      {branding ? <SchoolLogoCard branding={branding} /> : null}
      {branding ? <BrandColoursCard branding={branding} /> : null}
    </SettingsPage>
  );
};
