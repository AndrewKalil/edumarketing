import { PageLoader, SettingsPage } from "~components";
import { useSchoolDetails, useSetPageTitle } from "~hooks";

import { AthleticsCard } from "../AthleticsCard";
import { SETTINGS_PAGE_COPY } from "../SettingsPage.constants";

export const SettingsAthleticsSection = () => {
  useSetPageTitle("Athletics");
  const { isLoading, schoolId, athletics } = useSchoolDetails();

  if (isLoading) return <PageLoader label={SETTINGS_PAGE_COPY.loading} />;

  return (
    <SettingsPage description={SETTINGS_PAGE_COPY.description}>
      <AthleticsCard schoolId={schoolId} athletics={athletics} />
    </SettingsPage>
  );
};
