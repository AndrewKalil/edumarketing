import { PageLoader, SettingsPage } from "~components";
import { useSchoolDetails, useSetPageTitle } from "~hooks";

import { BankDetailsCard } from "../BankDetailsCard";
import { BusinessOfficeCard } from "../BusinessOfficeCard";
import { SETTINGS_PAGE_COPY } from "../SettingsPage.constants";

export const BusinessOfficeSection = () => {
  useSetPageTitle("Business office");
  const { isLoading, schoolId, details } = useSchoolDetails();

  if (isLoading) return <PageLoader label={SETTINGS_PAGE_COPY.loading} />;

  return (
    <SettingsPage description={SETTINGS_PAGE_COPY.description}>
      <BusinessOfficeCard schoolId={schoolId} details={details} />
      <BankDetailsCard schoolId={schoolId} details={details} />
    </SettingsPage>
  );
};
