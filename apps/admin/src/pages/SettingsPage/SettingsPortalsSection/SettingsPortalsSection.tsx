import { PageLoader, SettingsPage } from "~components";
import { useSchoolDetails, useSetPageTitle } from "~hooks";

import { PortalsCard } from "../PortalsCard";
import { SETTINGS_PAGE_COPY } from "../SettingsPage.constants";

export const SettingsPortalsSection = () => {
  useSetPageTitle("Portals");
  const { isLoading, schoolId, portals } = useSchoolDetails();

  if (isLoading) return <PageLoader label={SETTINGS_PAGE_COPY.loading} />;

  return (
    <SettingsPage description={SETTINGS_PAGE_COPY.description}>
      <PortalsCard schoolId={schoolId} portals={portals} />
    </SettingsPage>
  );
};
